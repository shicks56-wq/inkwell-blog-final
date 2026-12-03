import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

export default function Login() {
    const { user, login, logout } = useAuth()
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    function handleSubmit(e) {
        e.preventDefault()

        if (!username || !password) {
            setError('Please fill in both fields.')
        } else if (password.length < 6) {
            setError('Password must be at least 6 characters long.')
        } else if (login(username, password)) {
            navigate('/blog')
        } else {
            setError('Invalid username or password.')
        }
    }

    if (user) {
        return (
            <div className="form-box">
                <h2>You are already logged in as {user.name}.</h2>
                <button onClick={logout}>Logout</button>
            </div>
        )
    }

    return (
        <form className="form-box" onSubmit={handleSubmit}>
            <h2>Login</h2>

            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}                         
            />

            {error && <p className="error">{error}</p>}
            
            <button type="submit">Login</button>
            <p className="hint">Demo: admin / 123456</p>
           </form>
    )
}
