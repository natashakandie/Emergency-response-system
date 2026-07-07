const path = require("path");
const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const methodOverride = require("method-override");
const csurf = require("csurf");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const incidentRoutes = require("./routes/incidentRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const viewRoutes = require("./routes/viewRoutes");
const { verifyToken } = require("./middleware/auth");
const { socketHandler } = require("./sockets/notifications");

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride("_method"));
app.use(morgan("dev"));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

const csrfProtection = csurf({ cookie: true });
app.use(csrfProtection);
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  res.locals.csrfToken = req.csrfToken();
  next();
});

app.use("/auth", authRoutes);
app.use("/api/users", verifyToken, userRoutes);
app.use("/api/incidents", verifyToken, incidentRoutes);
app.use("/api/notifications", verifyToken, notificationRoutes);
app.use("/", viewRoutes);

app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    return res.status(403).send("Form tampered with.");
  }
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Internal Server Error" });
});

socketHandler(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, "localhost", () => {
  console.log(`ERIMS running on http://localhost:${PORT}`);
});
