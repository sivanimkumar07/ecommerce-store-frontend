function Products() {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Our Products</h2>

            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm">
                        <div
                            className="bg-light d-flex align-items-center justify-content-center"
                            style={{ height: '200px' }}
                        >
                            Product Image
                        </div>

                        <div className="card-body">
                            <h5 className="card-title">Sample Product</h5>
                            <p className="card-text text-muted">
                                Product description will appear here.
                            </p>
                            <h5 className="text-success">₹999</h5>
                            <button className="btn btn-success w-100">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Products