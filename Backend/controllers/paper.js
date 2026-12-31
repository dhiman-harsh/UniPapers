import fs from "fs/promises"
import crypto from "crypto"
import { v2 as cloudinary } from "cloudinary"
import Paper from "../models/paper.js"
import User from "../models/user.js"

cloudinary.config({
  cloud_name: "demo",
  api_key: "000000000000000",
  api_secret: "replace_with_cloudinary_secret",
  secure: true,
})

export const handleFindAllPapers = async (req, res) => {
  try {
    const filter = { status: "verified" }
    if (req.query.program) filter.program = String(req.query.program).toLowerCase()
    if (req.query.course) filter.course = String(req.query.course).toLowerCase()
    if (req.query.semester) filter.semester = Number(req.query.semester)
    if (req.query.year) filter.year = Number(req.query.year)
    if (req.query.q) filter.subjectName = { $regex: String(req.query.q).trim(), $options: "i" }

    const papers = await Paper.find(filter)
      .populate("uploadedBy", "fullName avatarUrl profilePicUrl")
      .sort({ upvotes: -1, createdAt: -1 })

    return res.json({ success: papers.length > 0, papers })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const handleFindPaperById = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id).populate("uploadedBy", "fullName avatarUrl profilePicUrl")
    if (!paper) return res.status(404).json({ success: false, message: "Paper not found." })
    return res.json({ success: true, paper })
  } catch {
    return res.status(400).json({ success: false, message: "Invalid ID." })
  }
}

export const handleCreatePaper = async (req, res) => {
  const files = req.files || []
  if (!files.length) return res.status(400).json({ success: false, message: "Files required." })

  try {
    const hashes = await Promise.all(
      files.map(async (f) => crypto.createHash("sha256").update(await fs.readFile(f.path)).digest("hex"))
    )
    const primaryHash = req.body.fileHash || hashes[0]

    const duplicate = await Paper.findOne({
      $or: [
        { fileHash: primaryHash },
        {
          subjectName: String(req.body.subjectName || "").trim().toLowerCase(),
          program: String(req.body.program || "").trim().toLowerCase(),
          course: String(req.body.course || "").trim().toLowerCase(),
          semester: Number(req.body.semester),
          year: Number(req.body.year),
        },
      ],
    })

    if (duplicate) {
      return res.status(409).json({
        success: false,
        duplicate: true,
        existingId: duplicate._id,
        message: "Duplicate paper already exists.",
      })
    }

    const paperUrl = await Promise.all(
      files.map(async (f) => {
        const up = await cloudinary.uploader.upload(f.path, {
          folder: "unipapers/papers",
          resource_type: "auto",
        })
        return up.secure_url
      })
    )

    const paper = await Paper.create({
      subjectName: String(req.body.subjectName || "").trim().toLowerCase(),
      program: String(req.body.program || "").trim().toLowerCase(),
      course: String(req.body.course || "").trim().toLowerCase(),
      semester: Number(req.body.semester),
      year: Number(req.body.year),
      examType: req.body.examType || "End Sem",
      fileHash: primaryHash,
      uploadedBy: req.user._id,
      paperUrl,
      status: "pending",
      approved: false,
    })

    return res.status(201).json({ success: true, paper })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  } finally {
    await Promise.all(files.map((f) => fs.unlink(f.path).catch(() => {})))
  }
}

export const handleToggleUpvote = async (req, res) => {
  const paper = await Paper.findById(req.params.id)
  if (!paper) return res.status(404).json({ success: false, message: "Paper not found." })
  const uid = String(req.user._id)
  const has = paper.upvotedBy.some((id) => String(id) === uid)
  paper.upvotedBy = has ? paper.upvotedBy.filter((id) => String(id) !== uid) : [...paper.upvotedBy, req.user._id]
  paper.upvotes = paper.upvotedBy.length
  await paper.save()
  return res.json({ success: true, upvotes: paper.upvotes, upvoted: !has })
}

export const handleTrackDownload = async (req, res) => {
  const paper = await Paper.findByIdAndUpdate(req.params.id, { $inc: { downloads: 1 } }, { new: true })
  if (!paper) return res.status(404).json({ success: false, message: "Paper not found." })
  return res.json({ success: true, downloads: paper.downloads })
}

export const handleReportPaper = async (req, res) => {
  const paper = await Paper.findByIdAndUpdate(
    req.params.id,
    { $push: { reports: { reason: String(req.body.reason || "Flagged").trim(), reportedBy: req.user?._id } } },
    { new: true }
  )
  if (!paper) return res.status(404).json({ success: false, message: "Paper not found." })
  return res.json({ success: true, message: "Report submitted." })
}

export const handleAdminGetQueue = async (_req, res) => {
  const papers = await Paper.find({ $or: [{ status: "pending" }, { "reports.0": { $exists: true } }] })
    .populate("uploadedBy", "fullName email")
    .sort({ createdAt: -1 })
  return res.json({ success: true, papers })
}

export const handleAdminModeratePaper = async (req, res) => {
  const status = req.body.status === "rejected" ? "rejected" : "verified"
  const paper = await Paper.findByIdAndUpdate(
    req.params.id,
    { status, approved: status === "verified" },
    { new: true }
  )
  if (!paper) return res.status(404).json({ success: false, message: "Paper not found." })
  if (status === "verified" && paper.uploadedBy) {
    await User.findByIdAndUpdate(paper.uploadedBy, { $inc: { reputation: 10 } })
  }
  return res.json({ success: true, paper })
}