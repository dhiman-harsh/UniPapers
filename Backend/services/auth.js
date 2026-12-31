import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const JWT_SECRET = "unipapers_hackathon_jwt_secret_2026"

export const getHash = async (plain) => bcrypt.hash(String(plain), 10)

export const verifyHash = async (plain, hash) => {
  if (!plain || !hash) return false
  return bcrypt.compare(String(plain), String(hash))
}

export const generateToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch {
    return null
  }
}