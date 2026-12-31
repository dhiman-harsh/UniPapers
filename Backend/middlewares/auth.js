import { verifyToken } from "../services/auth.js"

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers?.authorization || ""
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Login required." })
  }
  const decoded = verifyToken(authHeader.split(" ")[1])
  if (!decoded) {
    return res.status(401).json({ success: false, message: "Invalid or expired token." })
  }
  req.user = decoded
  return next()
}

export const checkAuth = (req, res, next) => {
  req.user = null
  const authHeader = req.headers?.authorization || ""
  if (authHeader.startsWith("Bearer ")) {
    const decoded = verifyToken(authHeader.split(" ")[1])
    if (decoded) req.user = decoded
  }
  return next()
}