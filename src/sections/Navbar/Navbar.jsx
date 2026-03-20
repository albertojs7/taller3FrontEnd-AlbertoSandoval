import { Link, NavLink } from "react-router-dom";
import "./Navbar.css"
function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo">
                    <Link to="/" style={{ color: "#E94560", textDecoration: "none" }}>ReactAcademy</Link>
                </div>

                <ul className="nav-links">
                    <li><NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Inicio</NavLink></li>
                    <li><NavLink to="/cursos" className={({ isActive }) => isActive ? "active" : ""}>Cursos</NavLink></li>
                    <li><NavLink to="/nosotros" className={({ isActive }) => isActive ? "active" : ""}>Nosotros</NavLink></li>
                    <li><Link to="/login" className="login-btn">Login</Link></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar