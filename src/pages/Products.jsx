
import { useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import api from '../services/api'

function Products() {
    const dispatch = useDispatch()

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('default')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/api/products/')
                setProducts(response.data)
            } catch (err) {
                console.error('Products API Error:', err)
                setError('Unable to load products. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const handleAddToCart = (product) => {
        dispatch(addToCart(product))
        setSuccess(`${product.name} added to cart!`)

        setTimeout(() => setSuccess(''), 3000)
    }

    const filteredProducts = useMemo(() => {
        let result = products.filter(product =>
            product.is_active &&
            product.name.toLowerCase().includes(search.toLowerCase())
        )

        if (sort === 'low') {
            result.sort((a, b) => Number(a.price) - Number(b.price))
        } else if (sort === 'high') {
            result.sort((a, b) => Number(b.price) - Number(a.price))
        } else if (sort === 'name') {
            result.sort((a, b) => a.name.localeCompare(b.name))
        }

        return result
    }, [products, search, sort])

    return (
        <main className="products-page">

            <section className="products-banner">
                <div className="container">
                    <span>DISCOVER OUR COLLECTION</span>
                    <h1>Thoughtfully Selected.<br />Beautifully Yours.</h1>
                    <p>Explore our collection and find something special.</p>
                </div>
            </section>

            <section className="container products-content">

                <div className="products-toolbar">
                    <div>
                        <h2>All Products</h2>
                        <p>{filteredProducts.length} products available</p>
                    </div>

                    <div className="products-filters">
                        <input
                            type="search"
                            className="form-control product-search"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            className="form-select product-sort"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="default">Sort: Featured</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </div>
                </div>

                {success && (
                    <div className="alert alert-success text-center">
                        {success}
                    </div>
                )}

                {loading && (
                    <p className="text-center py-5">
                        Loading our collection...
                    </p>
                )}

                {error && (
                    <div className="alert alert-danger text-center">
                        {error}
                    </div>
                )}

                {!loading && !error && filteredProducts.length === 0 && (
                    <div className="products-empty">
                        <h4>No products found</h4>
                        <p>Try another search term or check back later.</p>
                    </div>
                )}

                <div className="row g-4">
                    {filteredProducts.map(product => (
                        <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                            <article className="premium-product-card">

                                <div className="product-image-wrapper">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="product-image"
                                        />
                                    ) : (
                                        <div className="product-image-placeholder">
                                            Product Image
                                        </div>
                                    )}

                                    {product.stock_quantity <= 0 && (
                                        <span className="stock-label">
                                            Sold Out
                                        </span>
                                    )}
                                </div>

                                <div className="product-card-content">
                                    <h5>{product.name}</h5>

                                    <p className="product-description">
                                        {product.description || 'Discover this product from our collection.'}
                                    </p>

                                    <div className="product-card-bottom">
                                        <strong>
                                            ₹{Number(product.price).toLocaleString('en-IN')}
                                        </strong>

                                        <button
                                            type="button"
                                            className="add-cart-btn"
                                            disabled={product.stock_quantity <= 0}
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            {product.stock_quantity > 0
                                                ? 'Add to Cart +'
                                                : 'Sold Out'}
                                        </button>
                                    </div>

                                    <p className="product-stock">
                                        {product.stock_quantity > 0
                                            ? `${product.stock_quantity} in stock`
                                            : 'Currently unavailable'}
                                    </p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>

            </section>
        </main>
    )
}

export default Products
