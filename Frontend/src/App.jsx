import { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Papers from './pages/Papers'
import IndividualPaper from './pages/IndividualPaper'
import UploadPaper from './pages/UploadPaper'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import { ForgotPassword, ResetPassword, VerifyEmail } from './pages/AuthFlows'
import AdminLayout from './admin/pages/AdminLayout'
import AdminHome from './admin/pages/AdminHome'
import AdminLogin from './admin/pages/AdminLogin'
import { authContext } from '../context/Auth.jsx'
import { AdminContext } from './admin/context/AdminContextProvider.jsx'

export default function App() {
  const { isLoggedIn } = useContext(authContext)
  const { admin } = useContext(AdminContext)

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/papers" element={<Papers />} />
        <Route path="/papers/upload" element={<UploadPaper />} />
        <Route path="/papers/:id" element={<IndividualPaper />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route
          path="/profile"
          element={isLoggedIn ? <Profile /> : <Navigate to="/login" replace />}
        />
      </Route>

      <Route
        path="/admin"
        element={admin ? <AdminLayout /> : <Navigate to="/admin/login" replace />}
      >
        <Route index element={<AdminHome />} />
        <Route path="papers" element={<AdminHome />} />
        <Route path="users" element={<AdminHome />} />
        <Route path="settings" element={<AdminHome />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}