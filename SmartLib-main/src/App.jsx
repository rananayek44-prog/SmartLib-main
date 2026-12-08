import AdminLogin from "./auth/admin_login";
import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LocomotiveScroll from 'locomotive-scroll'
import './App.css'
import Landingpage from './Components/landingpage'
import Login from './auth/student_login'
import Registration from './auth/student_registration'
import AdminDashboard from './Components/admin_dashboard'

function App() {
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll()
    return () => {
      locomotiveScroll.destroy()
    }
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
