
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
} from '../redux/slices/cartSlice'

function Cart() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const cartItems = useSelector(state => state.cart.items)

    const totalAmount = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    )

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <div className="text-center py-5">
                    <h5>Your cart is empty!</h5>
                    <p className="text-muted">
                        Add some products to your cart.
                    </p>

                    <button
                        className="btn btn-success"
                        onClick={() => navigate('/products')}
                    >
                        Browse Products
                    </button>
                </div>
            ) : (
                <>
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {cartItems.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>

                                        <td>
                                            ₹{Number(item.price).toLocaleString('en-IN')}
                                        </td>

                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => dispatch(decreaseQuantity(item.id))}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    -
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => dispatch(increaseQuantity(item.id))}
                                                    disabled={item.quantity >= item.stock_quantity}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </td>

                                        <td>
                                            ₹{(
                                                Number(item.price) * item.quantity
                                            ).toLocaleString('en-IN')}
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => dispatch(removeFromCart(item.id))}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="text-end mt-4">
                        <h4>
                            Total: ₹{totalAmount.toLocaleString('en-IN')}
                        </h4>

                        <button
                            className="btn btn-success mt-3 px-4"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

export default Cart
