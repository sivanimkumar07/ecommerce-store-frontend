
import { useLocation, useNavigate } from 'react-router-dom'

function OrderSuccess() {
    const location = useLocation()
    const navigate = useNavigate()

    const order = location.state?.order

    return (
        <div className="container py-5">
            <div className="card shadow-sm p-5 text-center mx-auto"
                style={{ maxWidth: '600px' }}>

                <h1 className="text-success mb-3">
                    ✓
                </h1>

                <h2>Order Placed Successfully!</h2>

                <p className="text-muted mt-3">
                    Thank you for shopping with us.
                </p>

                {order && (
                    <div className="mt-3">
                        <p>
                            <strong>Order Number:</strong>{' '}
                            {order.order_number}
                        </p>

                        <p>
                            <strong>Total Amount:</strong>{' '}
                            ₹{Number(order.total_amount).toLocaleString('en-IN')}
                        </p>

                        <p>
                            <strong>Status:</strong> {order.status}
                        </p>
                    </div>
                )}

                <button
                    className="btn btn-success mt-3"
                    onClick={() => navigate('/products')}
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    )
}

export default OrderSuccess
