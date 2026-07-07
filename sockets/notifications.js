const socketService = require("./socketService");

const socketHandler = (io) => {
  socketService.initSocket(io);
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("joinRoom", (room) => {
      socket.join(room);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
};

module.exports = {
  socketHandler,
};
