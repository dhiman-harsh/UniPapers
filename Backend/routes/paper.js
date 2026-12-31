import express from "express"
import {
  handleFindAllPapers, handleFindPaperById, handleCreatePaper,
  handleToggleUpvote, handleTrackDownload, handleReportPaper,
} from "../controllers/paper.js"
import { requireAuth, checkAuth } from "../middlewares/auth.js"
import { upload } from "../middlewares/upload.js"

const router = express.Router()
router.get("/", handleFindAllPapers)
router.get("/:id", handleFindPaperById)
router.post("/upload", requireAuth, upload.array("files", 10), handleCreatePaper)
router.post("/:id/upvote", requireAuth, handleToggleUpvote)
router.post("/:id/download", handleTrackDownload)
router.post("/:id/report", checkAuth, handleReportPaper)
export default router