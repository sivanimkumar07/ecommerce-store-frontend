
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

function Register() {
    const navigate = useNavigate()

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phoneNumber, setPhoneNumber] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)

        try {
            await api.post('/api/auth/register/', {
                full_name: fullName,
                email,
                phone_number: phoneNumber,
                password,
            })

            setSuccess('Account created successfully! Please login.')

            setTimeout(() => {
                navigate('/login')
            }, 1500)

        } catch (err) {
            const data = err.response?.data

            if (data?.email) {
                setError('This email is already registered.')
            } else if (data?.password) {
                setError('Password must contain at least 8 characters.')
            } else {
                setError(
                    data?.message || 'Registration failed. Please try again.'
                )
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <div className="auth-card register-card">

                <div className="auth-image-panel">
                    <div className="auth-image-overlay">
                        <span className="auth-image-tag">EVERGREEN MEMBERSHIP</span>
                        <h1>Make every purchase feel special.</h1>
                        <p>
                            Discover thoughtfully selected products and enjoy
                            a shopping experience made around you.
                        </p>
                        <div className="auth-image-footer">
                            A BETTER WAY TO SHOP
                        </div>
                    </div>
                </div>

                <div className="auth-form-panel">
                    <div className="auth-form-inner">
                        <span className="auth-eyebrow">JOIN EVERGREEN</span>

                        <h2>Create your account</h2>

                        <p className="auth-description">
                            Sign up to explore our collection and start shopping.
                        </p>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleRegister}>
                            <div className="auth-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="auth-input"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="auth-input"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Phone Number <span>(Optional)</span></label>
                                <input
                                    type="tel"
                                    className="auth-input"
                                    placeholder="Enter your phone number"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </div>

                            <div className="auth-field">
                                <label>Password</label>
                                <div className="password-field">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        className="auth-input"
                                        placeholder="Create a password (minimum 8 characters)"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        minLength={8}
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
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <p className="auth-switch">
                            Already have an account?{' '}
                            <Link to="/login">Sign in</Link>
                        </p>
                    </div>
                </div>

            </div>
        </main>
    )
}

export default Register
