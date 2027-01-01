function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}

function requireRole(...roles) {
  return function (req, res, next) {
    if (!roles.includes(req.session.user.role)) {
      const err = new Error("You are not authorised");
      err.status = 403;
      return next(err);
    }
    next();
  };
}

export { requireLogin, requireRole };
