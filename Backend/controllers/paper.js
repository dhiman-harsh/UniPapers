import { verifyToken } from "../services/auth.js"
import Paper from "../models/paper.js"
import multer from "multer"
import {v2 as cloudinary} from "cloudinary"

cloudinary.config({
  secure: true
})

export const handleFindAllPapers = async (req, res) => {
    try {
        const queryParams = req.query
        let papers = null
        if (queryParams) {
            papers = await Paper.find({...queryParams, approved: true})
        } else {
            papers = await Paper.find({approved: true})
        }
        if (!papers || papers.length <= 0) {
            return res.json({
                success: false,
                message: "Papers not found"
            })
        }
        return res.json({
            success: true,
            message: "Papers found",
            papers
        })
    } catch (err) {
        console.log(err)
        return res.json({
            success: false,
            message: "Internal server error."
        })
    }
}

export const handleCreatePaper = async (req, res) => {
    const authHeader = req.headers?.authorization
    let user = null
    if (!authHeader) {
        return res.json({ msg: "login required" })
    }
    if (authHeader.startsWith('Bearer')) {
        const token = authHeader.split(' ')[1]
        user = verifyToken(token)
        if (!user) {
            return res.json({ msg: "login required" })
        }
    }
    const body = req.body
    const files = req.files
    try {
        // UPLOAD TO CLOUDINARY
        const cloudinaryUploads = await Promise.all(files.map(async (file) => {
            const result = await cloudinary.uploader.upload(`public/uploads/${file.filename}`)
            return result.secure_url
        }))
        console.log(cloudinaryUploads)
        // WRITE IN DB
        const paper = await Paper.create({
            ...body,
            "uploadedBy": user.data,
            "paperUrl": cloudinaryUploads
        })
        return res.status(201).json({
            success: true,
            message: "Paper created successfully.",
            paper
        })
    } catch (err) {
        console.error("network error:", err)
        return res.status(500).json({
            success: false,
            message: "Something went wrong.",
        })
    }
}