import express from "express"
import cors from "cors"
import { connectDB } from "./services/connection.js"
import staticRoutes from "./routes/static.js"
import userRoutes from "./routes/user.js"
import paperRoutes from "./routes/paper.js"
import adminRoutes from "./routes/admin.js"

const app = express()
const PORT = 5000

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/", staticRoutes)
app.use("/auth", userRoutes)
app.use("/paper", paperRoutes)
app.use("/admin", adminRoutes)

app.use((err, _req, res, _next) => {
  console.error("Server error:", err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  })
})

connectDB()
  .then(() => {
    console.log("MongoDB connected")
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message)
    process.exit(1)
  })