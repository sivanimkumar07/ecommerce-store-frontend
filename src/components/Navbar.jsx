
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const cartItems = useSelector(state => state.cart.items)
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const closeMenu = () => setMenuOpen(false)

    const navClass = ({ isActive }) =>
        `premium-nav-link ${isActive ? 'active' : ''}`

    return (
        <nav className="premium-navbar">
            <div className="container">
                <div className="premium-navbar-inner">

                    <Link to="/" className="premium-brand" onClick={closeMenu}>
                        <span className="brand-symbol">✦</span>
                        <span>
                            <strong>EVERGREEN</strong>
                            <small>THE PREMIUM STORE</small>
                        </span>
                    </Link>

                    <button
                        type="button"
                        className="mobile-menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>

                    <div className={`premium-nav-menu ${menuOpen ? 'show' : ''}`}>

                        <NavLink to="/" end className={navClass} onClick={closeMenu}>
                            Home
                        </NavLink>

                        <NavLink to="/products" className={navClass} onClick={closeMenu}>
                            Shop
                        </NavLink>

                        <NavLink to="/cart" className={navClass} onClick={closeMenu}>
                            Cart
                            <span className="cart-count">{cartCount}</span>
                        </NavLink>

                        {isAuthenticated && (
                            <>
                                <NavLink to="/checkout" className={navClass} onClick={closeMenu}>
                                    Checkout
                                </NavLink>

                                <NavLink to="/orders" className={navClass} onClick={closeMenu}>
                                    My Orders
                                </NavLink>

                                <NavLink to="/profile" className={navClass} onClick={closeMenu}>
                                    My Profile
                                </NavLink>
                            </>
                        )}

                        {!isAuthenticated && (
                            <>
                                <NavLink to="/login" className={navClass} onClick={closeMenu}>
                                    Login
                                </NavLink>

                                <Link
                                    to="/register"
                                    className="premium-register-btn"
                                    onClick={closeMenu}
                                >
                                    Create Account
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
