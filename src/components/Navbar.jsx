import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/images/kape-mundo-logo.png'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
            <div className="container">
                <NavLink className="navbar-brand" to="/" onClick={() => setIsOpen(false)}>
                    <img src={logo} alt="Kape Mundo logo" width="50" className="me-2 rounded-4" />
                    Kape Mundo
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    aria-controls="navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div id="navbarMenu" className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
                    <div className="navbar-nav ms-auto">
                        <NavLink className="nav-link" to="/" onClick={() => setIsOpen(false)}>
                            Home
                        </NavLink>

                        <NavLink className="nav-link" to="/about" onClick={() => setIsOpen(false)}>
                            About
                        </NavLink>

                        <NavLink className="nav-link" to="/services" onClick={() => setIsOpen(false)}>
                            Services
                        </NavLink>

                        <NavLink className="nav-link" to="/products" onClick={() => setIsOpen(false)}>
                            Shop Coffee
                        </NavLink>

                        <NavLink className="nav-link" to="/contact" onClick={() => setIsOpen(false)}>
                            Contact
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar