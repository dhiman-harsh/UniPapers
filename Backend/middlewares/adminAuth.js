import { getSessionId } from "../services/adminAuth.js"

export const restrictToAdminLogin = (req, res, next) => {
    const sessionId = req.headers.id.toString()
    if (sessionId) {
        const admin = getSessionId(sessionId)
        if(admin) {
            next()
        }
    }
    res.status(401).json({
        success: false,
        message: "Unauthorized access. Please login as admin."
    })
}