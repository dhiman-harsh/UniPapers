import crypto from "crypto"
import fs from "fs/promises"
import { v2 as cloudinary } from "cloudinary"
import User from "../models/user.js"
import { generateToken, getHash, verifyHash } from "../services/auth.js"

const APP_URL = "http://localhost:5173"

cloudinary.config({
  cloud_name: "demo",
  api_key: "000000000000000",
  api_secret: "replace_with_cloudinary_secret",
  secure: true,
})

const sanitizeUser = (doc) => {
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc }
  delete obj.password
  delete obj.resetTokenHash
  delete obj.resetTokenExpires
  delete obj.emailVerifyCodeHash
  delete obj.emailVerifyExpires
  return obj
}

export const handleCreateUser = async (req, res) => {
  try {
    const fullName = String(req.body.fullName || req.body.name || "").trim()
    const email = String(req.body.email || "").trim().toLowerCase()
    const password = String(req.body.password || "")

    if (fullName.length < 2 || !email || password.length < 8) {
      return res.status(400).json({ success: false, message: "Valid name, email, and 8+ char password required." })
    }

    if (await User.findOne({ email })) {
      return res.status(409).json({ success: false, message: "Email address is already registered." })
    }

    const code = String(Math.floor(100000 + Math.random() * 900000))
    const user = await User.create({
      fullName,
      email,
      password: await getHash(password),
      emailVerified: false,
      emailVerifyCodeHash: crypto.createHash("sha256").update(code).digest("hex"),
      emailVerifyExpires: new Date(Date.now() + 15 * 60 * 1000),
    })

    console.log(`[DEV] Email verify code for ${email}: ${code}`)
    const token = generateToken({ _id: user._id, email: user.email, role: user.role })
    return res.status(201).json({ success: true, token, user: sanitizeUser(user), requiresVerification: true })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const handleLogin = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase()
    const password = String(req.body.password || "")
    const user = await User.findOne({ email }).select("+password")
    if (!user || !user.password || !(await verifyHash(password, user.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password." })
    }
    const token = generateToken({ _id: user._id, email: user.email, role: user.role })
    return res.json({ success: true, token, user: sanitizeUser(user) })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const handleGoogleLogin = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase()
    if (!email) return res.status(400).json({ success: false, message: "Google email required." })
    let user = await User.findOne({ email })
    if (!user) {
      user = await User.create({
        fullName: req.body.fullName || email.split("@")[0],
        email,
        provider: "google",
        googleId: req.body.googleId,
        avatarUrl: req.body.avatarUrl || "",
        profilePicUrl: req.body.avatarUrl || "",
        emailVerified: true,
      })
    } else if (!user.emailVerified) {
      user.emailVerified = true
      await user.save()
    }
    const token = generateToken({ _id: user._id, email: user.email, role: user.role })
    return res.json({ success: true, token, user: sanitizeUser(user) })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const handleGetMe = async (req, res) => {
  const user = await User.findById(req.user._id)
  if (!user) return res.status(404).json({ success: false, message: "User not found." })
  return res.json({ success: true, user: sanitizeUser(user) })
}

export const handleLogout = (_req, res) => res.json({ success: true, message: "Logged out." })

export const handleForgot = async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase()
  const user = await User.findOne({ email })
  if (user) {
    const rawToken = crypto.randomBytes(32).toString("hex")
    user.resetTokenHash = crypto.createHash("sha256").update(rawToken).digest("hex")
    user.resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000)
    await user.save()
    console.log(`[DEV] Reset link: ${APP_URL}/reset-password?token=${rawToken}`)
  }
  return res.json({ success: true, message: "If registered, reset link sent." })
}

export const handleResetPassword = async (req, res) => {
  const { token, password } = req.body
  if (!token || String(password || "").length < 8) {
    return res.status(400).json({ success: false, message: "Valid token and 8+ char password required." })
  }
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex")
  const user = await User.findOne({ resetTokenHash: tokenHash, resetTokenExpires: { $gt: new Date() } })
  if (!user) return res.status(400).json({ success: false, message: "Invalid or expired reset link." })
  user.password = await getHash(password)
  user.resetTokenHash = undefined
  user.resetTokenExpires = undefined
  await user.save()
  return res.json({ success: true, message: "Password updated." })
}

export const handleSendVerification = async (req, res) => {
  const user = await User.findById(req.user._id)
  if (!user) return res.status(404).json({ success: false, message: "User not found." })
  const code = String(Math.floor(100000 + Math.random() * 900000))
  user.emailVerifyCodeHash = crypto.createHash("sha256").update(code).digest("hex")
  user.emailVerifyExpires = new Date(Date.now() + 15 * 60 * 1000)
  await user.save()
  console.log(`[DEV] Email verify code for ${user.email}: ${code}`)
  return res.json({ success: true, message: "Verification code sent." })
}

export const handleVerifyEmail = async (req, res) => {
  const codeHash = crypto.createHash("sha256").update(String(req.body.code || "")).digest("hex")
  const user = await User.findOne({
    _id: req.user._id,
    emailVerifyCodeHash: codeHash,
    emailVerifyExpires: { $gt: new Date() },
  })
  if (!user) return res.status(400).json({ success: false, message: "Invalid or expired code." })
  user.emailVerified = true
  user.emailVerifyCodeHash = undefined
  user.emailVerifyExpires = undefined
  await user.save()
  return res.json({ success: true, user: sanitizeUser(user) })
}

export const handleUpdateProfile = async (req, res) => {
  const allowed = {}
  if (req.body.fullName) allowed.fullName = String(req.body.fullName).trim()
  if (req.body.program) allowed.program = String(req.body.program).trim()
  if (req.body.semester) allowed.semester = Number(req.body.semester)
  const user = await User.findByIdAndUpdate(req.user._id, allowed, { new: true })
  if (!user) return res.status(404).json({ success: false, message: "User not found." })
  return res.json({ success: true, user: sanitizeUser(user) })
}

export const handleUploadAvatar = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "Image required." })
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "unipapers/avatars",
      resource_type: "image",
    })
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatarUrl: result.secure_url, profilePicUrl: result.secure_url },
      { new: true }
    )
    return res.json({ success: true, user: sanitizeUser(user) })
  } finally {
    await fs.unlink(req.file.path).catch(() => {})
  }
}

export const handleChangePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body
  if (String(newPassword || "").length < 8) {
    return res.status(400).json({ success: false, message: "New password must be 8+ chars." })
  }
  const user = await User.findById(req.user._id).select("+password")
  if (!user || !(await verifyHash(currentPassword, user.password))) {
    return res.status(401).json({ success: false, message: "Current password incorrect." })
  }
  user.password = await getHash(newPassword)
  await user.save()
  return res.json({ success: true, message: "Password changed." })
}

export const handleDeleteAccount = async (req, res) => {
  const user = await User.findById(req.user._id).select("+password")
  if (!user) return res.status(404).json({ success: false, message: "User not found." })
  if (user.password && !(await verifyHash(req.body.password || "", user.password))) {
    return res.status(401).json({ success: false, message: "Password confirmation failed." })
  }
  await User.findByIdAndDelete(req.user._id)
  return res.json({ success: true, message: "Account deleted." })
}