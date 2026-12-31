import { getSessionId } from "../services/adminAuth.js"

export const restrictToAdminLogin = (req, res, next) => {
  const sessionId = req.headers?.id ? String(req.headers.id) : ""
  if (!sessionId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access. Please login as admin.",
    })
  }
  const admin = getSessionId(sessionId)
  if (!admin) {
    return res.status(401).json({
      success: false,
      message: "Session expired. Please login again.",
    })
  }
  req.admin = admin
  return next()
}