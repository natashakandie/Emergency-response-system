const express = require("express");
const { body } = require("express-validator");
const incidentController = require("../controllers/incidentController");
const { authorize } = require("../middleware/role");
const router = express.Router();

router.get("/", incidentController.listIncidents);
router.get(
  "/report",
  authorize(["Citizen"]),
  incidentController.showReportForm,
);
router.post(
  "/report",
  authorize(["Citizen"]),
  incidentController.upload.single("image"),
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("incident_type_id")
      .notEmpty()
      .withMessage("Incident type is required"),
  ],
  incidentController.reportIncident,
);
router.get("/:id", incidentController.incidentDetails);
router.post(
  "/:id/update",
  authorize(["Dispatcher", "Responder"]),
  incidentController.updateIncident,
);

module.exports = router;
