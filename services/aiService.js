const classifyIncident = (description) => {
  const text = description.toLowerCase();
  if (text.includes("fire") || text.includes("smoke")) return "Fire";
  if (
    text.includes("injury") ||
    text.includes("bleed") ||
    text.includes("medical")
  )
    return "Medical";
  if (text.includes("accident") || text.includes("collision"))
    return "Accident";
  return "Security";
};

const predictSeverity = (description, incidentType) => {
  if (incidentType === "Fire" && description.toLowerCase().includes("multiple"))
    return "Critical";
  if (
    description.toLowerCase().includes("unconscious") ||
    description.toLowerCase().includes("severe")
  )
    return "High";
  return "Medium";
};

const recommendResource = (incidentType) => {
  switch (incidentType) {
    case "Fire":
      return "Fire engine, rescue crew";
    case "Medical":
      return "Ambulance, paramedic team";
    case "Accident":
      return "Tow truck, emergency medical responder";
    default:
      return "Security patrol, incident commander";
  }
};

module.exports = {
  classifyIncident,
  predictSeverity,
  recommendResource,
};
