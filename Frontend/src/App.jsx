import Home from "./pages/Home"
import { Routes, Route, BrowserRouter, Navigate } from "react-router"
import IndividualPaper from "./pages/IndividualPaper"
import NotFound from "./pages/NotFound"
import Papers from "./pages/Papers"
import UploadPaper from "./pages/UploadPaper"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Profile from "./pages/Profile"
import { authContext } from "../context/Auth"
import { useContext } from "react"
import AdminLayout from "./admin/pages/AdminLayout"
import AdminHome from "./admin/pages/AdminHome"
import Layout from "./layout/Layout"
import AdminLogin from "./admin/pages/AdminLogin"

const App = () => {
  const { isLoggedIn } = useContext(authContext)
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/papers/upload" element={isLoggedIn ? <UploadPaper /> : <Navigate to="/login" />} />
          <Route path="/papers/:id" element={<IndividualPaper />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={isLoggedIn ? <Profile /> : <Navigate to="/login" />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="/admin/papers" element={<AdminHome />} />
          <Route path="/admin/users" element={<AdminHome />} />
          <Route path="/admin/settings" element={<AdminHome />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App