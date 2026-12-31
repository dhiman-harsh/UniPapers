import express from "express"
import {
  handleCreateUser, handleLogin, handleGoogleLogin, handleGetMe, handleLogout,
  handleForgot, handleResetPassword, handleSendVerification, handleVerifyEmail,
  handleUpdateProfile, handleUploadAvatar, handleChangePassword, handleDeleteAccount,
} from "../controllers/user.js"
import { requireAuth } from "../middlewares/auth.js"
import { upload } from "../middlewares/upload.js"

const router = express.Router()
router.post("/signup", handleCreateUser)
router.post("/login", handleLogin)
router.post("/google", handleGoogleLogin)
router.post("/forgot-password", handleForgot)
router.post("/reset-password", handleResetPassword)

router.get("/me", requireAuth, handleGetMe)
router.post("/logout", requireAuth, handleLogout)
router.post("/send-verification", requireAuth, handleSendVerification)
router.post("/verify-email", requireAuth, handleVerifyEmail)
router.patch("/profile", requireAuth, handleUpdateProfile)
router.post("/avatar", requireAuth, upload.single("avatar"), handleUploadAvatar)
router.post("/change-password", requireAuth, handleChangePassword)
router.delete("/account", requireAuth, handleDeleteAccount)
export default router