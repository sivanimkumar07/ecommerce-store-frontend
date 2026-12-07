import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function OrderHistory() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const navigate = useNavigate()

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/api/orders/')
                setOrders(response.data)
            } catch (err) {
                setError('Unable to load your orders. Please login again.')
            } finally {
                setLoading(false)
            }
        }

        fetchOrders()
    }, [])

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-success"></div>
                <p className="mt-3">Loading orders...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container py-5 text-center">
                <div className="alert alert-danger">{error}</div>
                <button
                    className="btn btn-success"
                    onClick={() => navigate('/login')}
                >
                    Login
                </button>
            </div>
        )
    }

    return (
        <div className="container py-5">
            <h2 className="fw-bold mb-4">My Orders</h2>

            {orders.length === 0 ? (
                <div className="text-center py-5">
                    <h5>No orders found</h5>
                    <p className="text-muted">
                        You haven't placed any orders yet.
                    </p>
                    <button
                        className="btn btn-success"
                        onClick={() => navigate('/products')}
                    >
                        Browse Products
                    </button>
                </div>
            ) : (
                <div className="row g-4">
                    {orders.map((order) => (
                        <div className="col-12" key={order.id}>
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between flex-wrap gap-3">
                                        <div>
                                            <h5 className="fw-bold">
                                                Order #{order.order_number}
                                            </h5>
                                            <p className="text-muted mb-1">
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <div>
                                            <span className="badge bg-success">
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between">
                                        <span className="text-muted">
                                            Total Amount
                                        </span>
                                        <strong>
                                            ₹{Number(order.total_amount).toLocaleString('en-IN')}
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default OrderHistory