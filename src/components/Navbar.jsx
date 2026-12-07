
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Navbar() {
    const cartItems = useSelector(state => state.cart.items)
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    E-Commerce Store
                </Link>

                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    <Link className="nav-link" to="/products">
                        Products
                    </Link>

                    <Link className="nav-link" to="/cart">
                        Cart
                        <span className="badge bg-success ms-1">
                            {cartCount}
                        </span>
                    </Link>

                    {isAuthenticated && (
                        <>
                            <Link className="nav-link" to="/checkout">
                                Checkout
                            </Link>

                            <Link className="nav-link" to="/orders">
                                My Orders
                            </Link>

                            <Link className="nav-link" to="/profile">
                                My Profile
                            </Link>
                        </>
                    )}

                    {!isAuthenticated && (
                        <>
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>

                            <Link className="nav-link" to="/register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
