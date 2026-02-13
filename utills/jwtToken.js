const jwt = require("jsonwebtoken");
function authenticateToken(req, res, next) {
  const excludeURLs = [""];
  if (excludeURLs.includes(req.originalUrl)) return next();

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (token == null) return res.sendStatus(401);
  jwt.verify(token, "test-secret", (err, user) => {
    if (err)
      return res
        .status(403)
        .json({ message: "Session is expired", expired: "Y" });
    req.userInfo = user;
    next();
  });
}
function verifyRefreshToken(token) {
  const userInfo = jwt.verify(token, "test-secret", (err, user) => {
    if (err)
      return res
        .status(403)
        .json({ message: "Session is expired", expired: "Y" });
    return user;
  });
  return userInfo;
}
function generateAccessToken(userInfo) {
  return jwt.sign({ user: userInfo }, "test-secret", {
    expiresIn: "7d",
  });
}
function refreshAccessToken(userInfo) {
  return jwt.sign({ user: userInfo }, "test-secret", {
    expiresIn: "7d",
  });
}
module.exports = {
  authenticateToken,
  generateAccessToken,
  refreshAccessToken,
  verifyRefreshToken,
};
