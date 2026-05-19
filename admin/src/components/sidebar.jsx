
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Sidebar = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const links = [
    { to: '/dashboard/UploadItems', label: 'Add stock' },
    { to: '/dashboard/TotalSales', label: 'Total sales' },
    { to: '/dashboard/track', label: 'Product track' },
    { to: '/dashboard/Consumer', label: 'Customer management' },
    { to: '/dashboard/Stock', label: 'Stock management' }
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <>
      <div className="w-full md:w-[18%] min-h-screen md:mt-10 p-5 border-b-2 md:border-b-0 md:border-r-2 border-[#547A95]/20 bg-white">
        <div className="flex flex-col gap-3 font-bold">
          {links.map((link) => (
            <NavLink
              key={link.to + link.label}
              to={link.to}
              className={({ isActive }) =>
                `w-full rounded-2xl border px-4 py-4 text-left text-sm transition ${
                  isActive
                    ? 'bg-[#547A95] text-white border-[#547A95]'
                    : 'bg-white text-[#2C3947] border-[#547A95]/30 hover:border-[#547A95]/50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full rounded-2xl border px-4 py-4 text-left text-sm font-bold transition bg-red-50 text-red-600 border-red-300 hover:bg-red-100 hover:border-red-400 mt-4"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  )
}

export default Sidebar 