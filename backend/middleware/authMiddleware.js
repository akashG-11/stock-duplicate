module.exports = function allowedRoles(...roles) {
  return (req, res, next) => {
    const role = req.headers['x-role'];

    if (!role) {
      return res.status(403).json({ message: 'Role not provided' });
    }

    if (!roles.includes(role)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    next();
  };
};
