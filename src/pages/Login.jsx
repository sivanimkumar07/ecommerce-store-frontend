
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

import api from '../services/api'
import { loginSuccess } from '../redux/slices/authSlice'

function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await api.post('/api/auth/login/', {
                email,
                password,
            })

            dispatch(loginSuccess({
                user: response.data.user,
                access: response.data.access,
                refresh: response.data.refresh,
            }))

            navigate('/')
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Login failed. Please check your email and password.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <div className="container">
                <div className="auth-card">

                    <div className="auth-image-panel">
                        <div>
                            <span>WELCOME TO EVERGREEN</span>
                            <h2>Good things are waiting for you.</h2>
                            <p>
                                Discover beautiful products and enjoy
                                a delightful shopping experience.
                            </p>
                        </div>

                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85"
                            alt="Shopping collection"
                        />
                    </div>

                    <div className="auth-form-panel">
                        <span className="section-label">YOUR ACCOUNT</span>
                        <h1>Welcome Back</h1>
                        <p className="auth-description">
                            Sign in to continue your shopping journey.
                        </p>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin}>
                            <div className="mb-4">
                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control auth-input"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label">
                                    Password
                                </label>

                                <div className="password-field">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-control auth-input"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? 'Signing In...' : 'Sign In'}
                            </button>
                        </form>

                        <p className="auth-switch">
                            Don't have an account?
                            {' '}
                            <Link to="/register">Create Account</Link>
                        </p>
                    </div>

                </div>
            </div>
        </main>
    )
}

export default Login
