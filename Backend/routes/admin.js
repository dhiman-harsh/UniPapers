import express from "express"
import { handleAdminLogin, handleAdminLogout } from "../controllers/admin.js"
import { handleAdminGetQueue, handleAdminModeratePaper } from "../controllers/paper.js"
import { restrictToAdminLogin } from "../middlewares/adminAuth.js"

const router = express.Router()
router.post("/login", handleAdminLogin)
router.post("/logout", restrictToAdminLogin, handleAdminLogout)
router.get("/queue", restrictToAdminLogin, handleAdminGetQueue)
router.patch("/papers/:id/moderate", restrictToAdminLogin, handleAdminModeratePaper)
export default router