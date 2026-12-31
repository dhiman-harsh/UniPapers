import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    select: false,
  },
  profilePicUrl: {
    type: String,
    default: "",
  },
  avatarUrl: {
    type: String,
    default: "",
  },
  provider: {
    type: String,
    enum: ["local", "google"],
    default: "local",
  },
  googleId: { type: String },
  program: { type: String, default: "BCA" },
  semester: { type: Number, default: 1 },
  role: { type: String, enum: ["student", "moderator", "admin"], default: "student" },
  emailVerified: { type: Boolean, default: false },
  emailVerifyCodeHash: { type: String, select: false },
  emailVerifyExpires: { type: Date, select: false },
  resetTokenHash: { type: String, select: false },
  resetTokenExpires: { type: Date, select: false },
  reputation: { type: Number, default: 0 },
}, { timestamps: true })

const User = mongoose.model("users", userSchema)

export default User