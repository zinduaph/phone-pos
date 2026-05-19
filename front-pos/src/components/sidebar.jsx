import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const links = [
    { to: '/dashboard/dashboardHome', label: 'Home'},
    { to: '/dashboard/sale', label: 'Sales' },
    { to: '/dashboard/totalSales', label: 'Total sales' },
    { to: '/dashboard/product', label: 'Product track' },
    { to: '/dashboard/customerPage', label: 'Customer management' },
    
  ]

  return (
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
      </div>
    </div>
  )
}
export default Sidebar;