
import axios from 'axios'
import store from '../redux/store'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Automatically attach JWT access token to API requests.
api.interceptors.request.use(
    (config) => {
        const accessToken = store.getState().auth.accessToken

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api
