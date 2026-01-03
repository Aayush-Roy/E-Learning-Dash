// src/pages/dashboard/Profile.jsx
import { useEffect, useState } from 'react'
import { authAPI } from '../../api/auth.api'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await authAPI.getMe()
      console.log("profile res->", response.data.data.user)
      setUser(response.data.data.user)
      localStorage.setItem('user', JSON.stringify(response.data.data))
    } catch (error) {
      toast.error('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  if (loading) return <Loader />

  return (
    <div className="p-6 md:ml-64">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Profile
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-6">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-600">
                  {user?.name?.charAt(0) || 'A'}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                <p className="text-primary-100">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {user?.name}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {user?.email}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white capitalize">
                  {user?.role}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Member Since</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Account Actions
              </h3>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    // Add edit profile functionality here
                    toast.success('Edit profile feature coming soon!')
                  }}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Edit Profile
                </button>
                
                <button
                  onClick={() => {
                    // Add change password functionality here
                    toast.success('Change password feature coming soon!')
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Change Password
                </button>
                
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile