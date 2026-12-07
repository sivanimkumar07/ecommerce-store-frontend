
import './App.css'

function App() {
  return (
    <div className="container-fluid p-0">
      <header className="bg-dark text-white py-3">
        <div className="container">
          <h3 className="mb-0">E-Commerce Store</h3>
        </div>
      </header>

      <main className="container py-5 text-center">
        <h1>Welcome to Our Store</h1>
        <p className="text-muted">
          Discover quality products at great prices.
        </p>
        <button className="btn btn-success">
          Explore Products
        </button>
      </main>

      <footer className="bg-light text-center py-3">
        <p className="mb-0">
          © 2026 E-Commerce Store. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
