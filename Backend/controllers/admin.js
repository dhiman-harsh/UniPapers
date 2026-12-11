import Admin from "../models/admin.js"
import { setSessionId } from "../services/adminAuth.js"

export const handleAdminLogin = async (req, res) => {
    try {
        const { username, password } = req.body
        const admin = await Admin.find({ username: username, password: password })
        // generate a sesson id
        const randomId = (Math.floor(1000 + Math.random() * 9000)).toString()
        // store it in memory
        setSessionId(randomId, admin)
        res.status(200).json({
            success: true,
            id: randomId,
            message: "logged in successfully"
        })
    } catch(err) {
        res.status(501).json({
            success: false,
            error: err.message
        })
    }
}