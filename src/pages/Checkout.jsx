
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import api from '../services/api'
import { clearCart } from '../redux/slices/cartSlice'

function Checkout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const cartItems = useSelector(state => state.cart.items)
    const isAuthenticated = useSelector(
        state => state.auth.isAuthenticated
    )

    const [shippingAddress, setShippingAddress] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const totalAmount = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    )

    const handlePlaceOrder = async (e) => {
        e.preventDefault()
        setError('')

        if (!isAuthenticated) {
            navigate('/login')
            return
        }

        if (cartItems.length === 0) {
            setError('Your cart is empty.')
            return
        }

        if (!shippingAddress.trim()) {
            setError('Please enter your shipping address.')
            return
        }

        setLoading(true)

        try {
            const orderData = {
                shipping_address: shippingAddress.trim(),
                items: cartItems.map(item => ({
                    product: item.id,
                    quantity: item.quantity,
                })),
            }

            const response = await api.post(
                '/api/orders/',
                orderData
            )

            dispatch(clearCart())

            navigate('/order-success', {
                state: { order: response.data }
            })

        } catch (err) {
            console.error('Order Placement Error:', err)

            const responseData = err.response?.data

            setError(
                responseData?.message ||
                responseData?.items?.[0] ||
                responseData?.shipping_address?.[0] ||
                'Unable to place your order. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center">
                <h3>Your cart is empty!</h3>
                <p className="text-muted">
                    Add products before proceeding to checkout.
                </p>

                <button
                    className="btn btn-success"
                    onClick={() => navigate('/products')}
                >
                    Browse Products
                </button>
            </div>
        )
    }

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Checkout</h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="row g-4">

                <div className="col-md-7">
                    <div className="card shadow-sm p-4">
                        <h4 className="mb-4">Shipping Details</h4>

                        <form onSubmit={handlePlaceOrder}>
                            <div className="mb-3">
                                <label className="form-label">
                                    Delivery Address
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="5"
                                    placeholder="Enter your complete delivery address"
                                    value={shippingAddress}
                                    onChange={e => setShippingAddress(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                                disabled={loading}
                            >
                                {loading
                                    ? 'Placing Order...'
                                    : 'Place Order'
                                }
                            </button>
                        </form>
                    </div>
                </div>

                <div className="col-md-5">
                    <div className="card shadow-sm p-4">
                        <h4 className="mb-4">Order Summary</h4>

                        {cartItems.map(item => (
                            <div
                                key={item.id}
                                className="d-flex justify-content-between mb-3"
                            >
                                <div>
                                    <strong>{item.name}</strong>
                                    <div className="text-muted small">
                                        Quantity: {item.quantity}
                                    </div>
                                </div>

                                <span>
                                    ₹{(
                                        Number(item.price) * item.quantity
                                    ).toLocaleString('en-IN')}
                                </span>
                            </div>
                        ))}

                        <hr />

                        <div className="d-flex justify-content-between">
                            <h5>Total Amount</h5>

                            <h5 className="text-success">
                                ₹{totalAmount.toLocaleString('en-IN')}
                            </h5>
                        </div>

                        <small className="text-muted mt-2">
                            Final amount will be calculated by the server.
                        </small>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Checkout
