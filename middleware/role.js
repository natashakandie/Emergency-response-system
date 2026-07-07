const roleNames = {
  1: "Citizen",
  2: "Dispatcher",
  3: "Responder",
  4: "Administrator",
};

const authorize = (allowedRoles) => {
  return (req, res, next) => {
    const currentRole = roleNames[req.user.role_id];
    if (!allowedRoles.includes(currentRole)) {
      return res.status(403).send("Forbidden");
    }
    next();
  };
};

module.exports = {
  authorize,
  roleNames,
};
