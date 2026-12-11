import express from "express"
import { restrictToAdminLogin } from "../middlewares/adminAuth.js"
import { handleAdminLogin } from "../controllers/admin.js"

const router = express.Router()

router.post("/", handleAdminLogin)
// router.get("/dashboard", restrictToAdminLogin, handleDashboard)
router.get("/test", restrictToAdminLogin, (req, res) => {
    res.json({
        success: true,
        message: "You are logged in as admin."
    })
})

export default router