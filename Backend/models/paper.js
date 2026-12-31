import mongoose from "mongoose"

const reportSchema = new mongoose.Schema({
  reason: { type: String, required: true, trim: true },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  createdAt: { type: Date, default: Date.now },
}, { _id: false })

const paperSchema = new mongoose.Schema({
  subjectName: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  program: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  semester: {
    type: Number,
    required: true,
  },
  course: {
    type: String,
    enum: ["core", "aec", "sec", "vac", "voc", "mdc", "other"],
    default: "other",
    lowercase: true,
  },
  year: {
    type: Number,
    required: true,
  },
  examType: {
    type: String,
    default: "End Sem",
  },
  paperUrl: {
    type: [String],
    required: true,
  },
  fileHash: {
    type: String,
    index: true,
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
  status: {
    type: String,
    enum: ["pending", "verified", "rejected"],
    default: "pending",
  },
  approved: {
    type: Boolean,
    default: false,
  },
  downloads: {
    type: Number,
    default: 0,
  },
  upvotes: {
    type: Number,
    default: 0,
  },
  upvotedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  }],
  reports: [reportSchema],
}, { timestamps: true })

const Paper = mongoose.model("papers", paperSchema)

export default Paper