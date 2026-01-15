import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import AdminPage from './pages/admin/AdminPage'
import UserPage from './pages/user/UserPage'
import Auth from './pages/admin/Auth'
import EventForm from './pages/admin/EventForm'
import ViewEvent from './pages/admin/ViewEvent'

function App() {


  return (
    <Routes>
      <Route path="/" element={<UserPage />} />
      <Route path="admin-page" element={<AdminPage />} />
      <Route path="login" element={<Auth />} />
  <Route path="add-event" element={<EventForm />} />
   <Route path="admin/view-events" element={<ViewEvent />} />
    </Routes>
  )
}

export default App
