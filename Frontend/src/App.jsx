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
import { useContext, useEffect, useState } from "react"
import AdminLayout from "./admin/pages/AdminLayout"
import AdminHome from "./admin/pages/AdminHome"
import Layout from "./layout/Layout"
import AdminLogin from "./admin/pages/AdminLogin"
import { AdminContext } from "./admin/context/AdminContextProvider.jsx"

const App = () => {
  const { admin, adminLogin, adminLogout } = useContext(AdminContext)
  const { isLoggedIn } = useContext(authContext)
  const id = localStorage.getItem("sessionId")
  let sessionId = null
  if(id != null && id != undefined && id != false && id != "null" && id != "undefined" && id != "false") {
    sessionId = id
  }
  useEffect(() => {
    sessionId ? adminLogin(sessionId) : adminLogin(null)
  }, [])
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/papers" element={<Papers />} />
          {/* <Route path="/papers/upload" element={isLoggedIn ? <UploadPaper /> : <Navigate to="/login" />} /> */}
          <Route path="/papers/upload" element={<UploadPaper />} />
          <Route path="/papers/:id" element={<IndividualPaper />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={isLoggedIn ? <Profile /> : <Navigate to="/login" />} />
        </Route>
        <Route path="/admin" element={sessionId ? <AdminLayout /> : <Navigate to="/admin/login" />}>
          <Route index element={<AdminHome />} />
          <Route path="papers" element={<AdminHome />} />
          <Route path="users" element={<AdminHome />} />
          <Route path="settings" element={<AdminHome />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App