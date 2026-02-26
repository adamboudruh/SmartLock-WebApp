import { NavLink } from 'react-router-dom'
import './NavBar.css'

function NavBar() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">🔒 SmartLock</span>
      <div className="navbar-links">
        <NavLink to="/"       className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/keys"   className={({ isActive }) => isActive ? 'active' : ''}>Keys</NavLink>
        <NavLink to="/events" className={({ isActive }) => isActive ? 'active' : ''}>Events</NavLink>
      </div>
    </nav>
  )
}

export default NavBar