import mongoose from "mongoose"

const MONGO_URI = "mongodb://127.0.0.1:27017/unipapers"

export const connectDB = () => mongoose.connect(MONGO_URI)