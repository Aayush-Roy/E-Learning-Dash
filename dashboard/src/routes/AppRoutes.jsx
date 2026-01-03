// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ProtectedRoute from '../components/ProtectedRoute'
import Loader from '../components/Loader'

// Auth Pages
import Login from '../pages/auth/Login'
import Signup from '../pages/auth/Signup'

// Dashboard Pages
import DashboardHome from '../pages/dashboard/DashboardHome'
import Profile from '../pages/dashboard/Profile'

// Course Pages
import CourseList from '../pages/courses/CourseList'
import CreateCourse from '../pages/courses/CreateCourse'
import EditCourse from '../pages/courses/EditCourse'
import CourseDetail from '../pages/courses/CourseDetail'

// Lecture Pages
import CreateLecture from '../pages/lectures/CreateLecture'
import EditLecture from '../pages/lectures/EditLecture'

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="md:pl-64">
        <Navbar 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isSidebarOpen={sidebarOpen}
        />
        <main className="py-6">
          {children}
        </main>
      </div>
    </div>
  )
}

const AppRoutes = () => {
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsAuthenticated(!!token)
    setLoading(false)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
      } />
      <Route path="/signup" element={
        isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />
      } />

      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Navigate to="/dashboard" />
        </ProtectedRoute>
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout>
            <DashboardHome />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/profile" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Profile />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/courses" element={
        <ProtectedRoute>
          <DashboardLayout>
            <CourseList />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/courses/create" element={
        <ProtectedRoute>
          <DashboardLayout>
            <CreateCourse />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/courses/edit/:id" element={
        <ProtectedRoute>
          <DashboardLayout>
            <EditCourse />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/courses/:id" element={
        <ProtectedRoute>
          <DashboardLayout>
            <CourseDetail />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/lectures/create/:courseId" element={
        <ProtectedRoute>
          <DashboardLayout>
            <CreateLecture />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/lectures/edit/:lectureId" element={
        <ProtectedRoute>
          <DashboardLayout>
            <EditLecture />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Catch all route */}
      <Route path="*" element={
        <Navigate to={isAuthenticated ? "/dashboard" : "/login"} />
      } />
    </Routes>
  )
}

export default AppRoutes