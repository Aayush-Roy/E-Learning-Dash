// // src/components/Navbar.jsx
// import { useEffect, useState } from 'react'
// import { MenuIcon, XIcon } from '@heroicons/react/24/outline'

// const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
//   const [user, setUser] = useState(null)

//   useEffect(() => {
//     const userData = localStorage.getItem('user')
//     if (userData) {
//       setUser(JSON.parse(userData))
//     }
//   }, [])

//   return (
//     <nav className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//       <div className="px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex items-center">
//             <button
//               onClick={toggleSidebar}
//               className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 md:hidden"
//             >
//               {isSidebarOpen ? (
//                 <XIcon className="w-6 h-6" />
//               ) : (
//                 <MenuIcon className="w-6 h-6" />
//               )}
//             </button>
//             <div className="md:ml-64">
//               <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
//                 Admin Dashboard
//               </h1>
//             </div>
//           </div>
//           <div className="flex items-center">
//             <div className="flex items-center space-x-4">
//               <div className="text-right hidden sm:block">
//                 <p className="text-sm font-medium text-gray-900 dark:text-white">
//                   {user?.name || 'Admin'}
//                 </p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400">
//                   {user?.role || 'Instructor'}
//                 </p>
//               </div>
//               <div className="flex-shrink-0">
//                 <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
//                   <span className="text-primary-700 dark:text-primary-300 font-semibold">
//                     {user?.name?.charAt(0) || 'A'}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navbar
// src/components/Navbar.jsx
import { useEffect, useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  return (
    <nav className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 md:hidden"
            >
              {isSidebarOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
            <div className="md:ml-64">
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {user?.name || 'Admin'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.role || 'Instructor'}
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                  <span className="text-primary-700 dark:text-primary-300 font-semibold">
                    {user?.name?.charAt(0) || 'A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar