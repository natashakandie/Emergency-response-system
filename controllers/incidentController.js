const { validationResult } = require("express-validator");
const multer = require("multer");
const path = require("path");
const incidentModel = require("../models/incidentModel");
const notificationService = require("../services/notificationService");
const aiService = require("../services/aiService");
const socketService = require("../sockets/socketService");

const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({ storage });

const reportIncident = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(422)
      .render("citizen/report-incident", {
        errors: errors.array(),
        oldInputs: req.body,
      });
  }

  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;
  const incidentTypeId = req.body.incident_type_id || 1;
  const classification = req.body.classification || aiService.classifyIncident(req.body.description);
  const severity = req.body.severity || aiService.predictSeverity(req.body.description, classification);
  const resourceRecommendation = req.body.resource_recommendation || aiService.recommendResource(classification);

  const incidentId = await incidentModel.createIncident({
    title: req.body.title,
    description: req.body.description,
    incident_type_id: incidentTypeId,
    user_id: req.user.id,
    latitude: req.body.latitude,
    longitude: req.body.longitude,
    severity,
    classification,
    resource_recommendation: resourceRecommendation,
    image_path: imagePath,
  });

  await notificationService.notifyIncidentCreated(req.user.id, incidentId);
  socketService.emit('incidentCreated', {
    id: incidentId,
    title: req.body.title,
    incident_type: classification,
    status: 'Pending',
    severity,
    latitude: req.body.latitude,
    longitude: req.body.longitude,
  });
  res.redirect("/dashboard");
};

const showReportForm = (req, res) => {
  res.render("citizen/report-incident", { errors: [], oldInputs: {} });
};

const incidentDetails = async (req, res) => {
  const incident = await incidentModel.getIncidentById(req.params.id);
  if (!incident) {
    return res.status(404).send("Incident not found");
  }

  res.render("citizen/incident-details", { incident });
};

const listIncidents = async (req, res) => {
  const incidents = await incidentModel.getAllIncidents();
  if (req.user.role_id === 1) {
    return res.render("citizen/dashboard", { incidents, user: req.user });
  }
  if (req.user.role_id === 2) {
    return res.render("dispatcher/dispatcher-dashboard", {
      incidents,
      user: req.user,
    });
  }
  if (req.user.role_id === 3) {
    return res.render("responder/responder-dashboard", {
      incidents,
      user: req.user,
    });
  }
  return res.render("admin/admin-dashboard", { incidents, user: req.user });
};

const updateIncident = async (req, res) => {
  const { status, priority, responder_id, note } = req.body;
  await incidentModel.updateIncidentStatus(req.params.id, status, priority, responder_id);
  await incidentModel.saveIncidentUpdate(req.params.id, responder_id, status, note);
  await notificationService.notifyIncidentUpdated(responder_id, req.params.id);
  socketService.emit('incidentUpdated', {
    id: req.params.id,
    status,
    priority,
    responder_id,
    note,
  });
  res.redirect(`/incidents/${req.params.id}`);
};

module.exports = {
  reportIncident,
  showReportForm,
  incidentDetails,
  listIncidents,
  updateIncident,
  upload,
};
