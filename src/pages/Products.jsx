
import { useEffect, useState } from 'react'
import api from '../services/api'

function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/api/products/')
                setProducts(response.data)
            } catch (err) {
                setError('Unable to load products. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Our Products</h2>

            {loading && (
                <p className="text-center">Loading products...</p>
            )}

            {error && (
                <div className="alert alert-danger text-center">
                    {error}
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <p className="text-center">No products available.</p>
            )}

            <div className="row">
                {products.filter(product => product.is_active).map(product => (
                    <div className="col-md-4 mb-4" key={product.id}>
                        <div className="card h-100 shadow-sm">
                            {product.image ? (
                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                            ) : (
                                <div
                                    className="bg-light d-flex align-items-center justify-content-center"
                                    style={{ height: '200px' }}
                                >
                                    Product Image
                                </div>
                            )}

                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>

                                <p className="card-text text-muted">
                                    {product.description}
                                </p>

                                <h5 className="text-success">
                                    ₹{Number(product.price).toLocaleString('en-IN')}
                                </h5>

                                <p className="text-muted">
                                    Stock: {product.stock_quantity}
                                </p>

                                <button
                                    className="btn btn-success w-100"
                                    disabled={product.stock_quantity <= 0}
                                >
                                    {product.stock_quantity > 0
                                        ? 'Add to Cart'
                                        : 'Out of Stock'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Products
