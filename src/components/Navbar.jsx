import { NavLink } from 'react-router-dom'
import logo from '../assets/images/kape-mundo-logo.png'

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
            <div className="container">
                <NavLink className="navbar-brand" to="/">
                    <img src={logo} alt="Kape Mundo logo" width="50" className="me-2 rounded-4" />
                    Kape Mundo
                </NavLink>

                <div className="navbar-nav ms-auto">
                    <NavLink className="nav-link" to="/">
                        Home
                    </NavLink>

                    <NavLink className="nav-link" to="/about">
                        About
                    </NavLink>

                    <NavLink className="nav-link" to="/services">
                        Services
                    </NavLink>

                    <NavLink className="nav-link" to="/products">
                        Shop Coffee
                    </NavLink>

                    <NavLink className="nav-link" to="/contact">
                        Contact
                    </NavLink>

                </div>
            </div>
        </nav>
    )
}

export default Navbar