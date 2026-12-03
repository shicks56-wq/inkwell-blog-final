import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

export default function Navbar() {
    const { user, logout } = useAuth()

    return (
        <nav className="navbar">
            <Link to="/" className="logo">Inkwell</Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/blog">Blog</Link>
                {user ? (
                    <>
                        <span>Hi, {user.name}</span>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <Link to="/login" className="btn">Login</Link>
                )}
            </div>
        </nav>
    )
}