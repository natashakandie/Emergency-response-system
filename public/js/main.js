document.addEventListener("DOMContentLoaded", () => {
  const socket = io();
  socket.on("incidentCreated", (incident) => {
    console.log("New incident:", incident);
  });
  socket.on("incidentUpdated", (incident) => {
    console.log("Incident updated:", incident);
  });
});

function renderIncidentMap(elementId, incidents) {
  const map = L.map(elementId).setView([0, 0], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "© OpenStreetMap contributors",
  }).addTo(map);

  if (!incidents || !incidents.length) {
    return;
  }

  const bounds = [];
  incidents.forEach((incident) => {
    if (!incident.latitude || !incident.longitude) return;
    const marker = L.marker([incident.latitude, incident.longitude]).addTo(map);
    marker.bindPopup(
      `<strong>${incident.title}</strong><br>${incident.incident_type}<br>Status: ${incident.status}`,
    );
    bounds.push([incident.latitude, incident.longitude]);
  });

  if (bounds.length) {
    map.fitBounds(bounds, { padding: [40, 40] });
  }
}

function renderDetailMap(elementId, incident) {
  const map = L.map(elementId).setView(
    [incident.latitude, incident.longitude],
    13,
  );
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "© OpenStreetMap contributors",
  }).addTo(map);
  L.marker([incident.latitude, incident.longitude])
    .addTo(map)
    .bindPopup(incident.title)
    .openPopup();
}
