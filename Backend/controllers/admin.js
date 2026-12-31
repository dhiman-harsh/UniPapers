import crypto from "crypto"
import Admin from "../models/admin.js"
import { setSessionId, deleteSessionId } from "../services/adminAuth.js"
import { verifyHash } from "../services/auth.js"

export const handleAdminLogin = async (req, res) => {
  try {
    const username = String(req.body.username || "").trim()
    const password = String(req.body.password || "")

    const admin = await Admin.findOne({ username }).select("+password")
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid admin credentials." })
    }

    const ok = admin.password.startsWith("$2")
      ? await verifyHash(password, admin.password)
      : admin.password === password

    if (!ok) {
      return res.status(401).json({ success: false, message: "Invalid admin credentials." })
    }

    const sessionId = crypto.randomUUID()
    setSessionId(sessionId, { _id: admin._id, username: admin.username })

    return res.status(200).json({
      success: true,
      id: sessionId,
      message: "Logged in successfully.",
    })
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message })
  }
}

export const handleAdminLogout = (req, res) => {
  if (req.headers?.id) deleteSessionId(req.headers.id)
  return res.json({ success: true, message: "Admin logged out." })
}