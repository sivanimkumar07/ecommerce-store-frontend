import { useEffect, useState } from 'react'
import api from '../services/api'

function Profile() {
    const [profile, setProfile] = useState({
        email: '',
        full_name: '',
        phone_number: '',
    })

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/api/users/profile/')
                setProfile(response.data)
            } catch (err) {
                setError('Unable to load profile. Please login again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [])

    const handleChange = (event) => {
        setProfile({
            ...profile,
            [event.target.name]: event.target.value,
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setSaving(true)
        setMessage('')
        setError('')

        try {
            const response = await api.patch('/api/users/profile/', {
                full_name: profile.full_name,
                phone_number: profile.phone_number,
            })

            setProfile(response.data)
            setMessage('Profile updated successfully!')
        } catch (err) {
            setError('Unable to update profile. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-success"></div>
                <p className="mt-3">Loading profile...</p>
            </div>
        )
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4 p-md-5">
                            <h2 className="fw-bold mb-4">My Profile</h2>

                            {message && (
                                <div className="alert alert-success">
                                    {message}
                                </div>
                            )}

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={profile.email}
                                        readOnly
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        className="form-control"
                                        value={profile.full_name || ''}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">
                                        Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        name="phone_number"
                                        className="form-control"
                                        value={profile.phone_number || ''}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={saving}
                                >
                                    {saving ? 'Saving...' : 'Update Profile'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile