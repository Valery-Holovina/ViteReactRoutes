import { NavLink, Outlet } from 'react-router-dom'
import './MainLayout.css'
 
export const MainLayout = ( ) => {
    const getNavClass = ({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')
 
    return (
        <div>
            <h1>Vite + React +routes</h1>
 
            <nav className="main-nav">
                <NavLink to="/"  className={getNavClass}>Home</NavLink>
                <NavLink to="/about" className={getNavClass}>About</NavLink>
                <NavLink to="/students" className={getNavClass}>Students</NavLink>
                <NavLink to="/login" className={getNavClass}>Login</NavLink>
            </nav>
 
            <main className="page-content">
                <Outlet />
            </main>
        </div>)
}
 
 