
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import api from '../services/api'

function Home() {
    const dispatch = useDispatch()

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [success, setSuccess] = useState('')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/api/products/')
                setProducts(response.data.filter(product => product.is_active))
            } catch (error) {
                console.error('Home Products API Error:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const handleAddToCart = (product) => {
        dispatch(addToCart(product))
        setSuccess(`${product.name} added to cart!`)
    }

    const featuredProducts = products.slice(0, 4)

    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="home-hero">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="hero-label">
                                THE ART OF EVERYDAY LIVING
                            </span>

                            <h1>
                                Discover a world of
                                <span> beautiful choices.</span>
                            </h1>

                            <p>
                                Explore thoughtfully selected products
                                that bring quality, comfort and style
                                into your everyday life.
                            </p>

                            <div className="d-flex flex-wrap gap-3 mt-4">
                                <Link to="/products" className="premium-btn">
                                    Explore Collection
                                </Link>

                                <Link to="/products" className="hero-secondary-btn">
                                    Shop Now
                                </Link>
                            </div>

                            <div className="hero-features">
                                <span>Quality Products</span>
                                <span>Easy Shopping</span>
                                <span>Secure Checkout</span>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="hero-image-wrapper">
                                <img
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
                                    alt="Premium shopping collection"
                                    className="hero-image"
                                />
                                <div className="hero-image-caption">
                                    <span>CURATED FOR YOU</span>
                                    <h5>Find your favourites</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="home-benefits container">
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="benefit-item">
                            <span>✦</span>
                            <div>
                                <h6>Quality Selection</h6>
                                <p>Products selected with care</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="benefit-item">
                            <span>◇</span>
                            <div>
                                <h6>Easy Shopping</h6>
                                <p>A smooth shopping experience</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="benefit-item">
                            <span>♡</span>
                            <div>
                                <h6>Made for You</h6>
                                <p>Discover products you will love</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section">
                <div className="container">

                    <div className="section-heading">
                        <div>
                            <span className="section-label">OUR COLLECTION</span>
                            <h2>Featured Products</h2>
                            <p>Discover something special for yourself.</p>
                        </div>

                        <Link to="/products" className="view-all-link">
                            View All Products →
                        </Link>
                    </div>

                    {success && (
                        <div className="alert alert-success">
                            {success}
                        </div>
                    )}

                    {loading && (
                        <p className="text-center py-5">
                            Loading our collection...
                        </p>
                    )}

                    {!loading && featuredProducts.length === 0 && (
                        <div className="empty-products">
                            <h5>Our collection is coming soon.</h5>
                            <p>Please check back later for new products.</p>
                            <Link to="/products" className="premium-btn">
                                Browse Products
                            </Link>
                        </div>
                    )}

                    <div className="row g-4">
                        {featuredProducts.map(product => (
                            <div className="col-6 col-lg-3" key={product.id}>
                                <div className="premium-product-card">

                                    <div className="product-image-wrapper">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="product-image"
                                            />
                                        ) : (
                                            <div className="product-image-placeholder">
                                                <span>Product Image</span>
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
                                            {product.description}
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
                                                    ? 'Add +'
                                                    : 'Sold Out'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom Banner */}
            <section className="home-bottom-banner">
                <div className="container text-center">
                    <span>YOUR NEXT FAVOURITE IS HERE</span>
                    <h2>A better way to discover products.</h2>
                    <p>Explore our complete collection and find what you love.</p>
                    <Link to="/products" className="banner-btn">
                        Start Shopping
                    </Link>
                </div>
            </section>

        </main>
    )
}

export default Home
