import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div>
            <section className="hero">
                <h1>Stories worth <span>the ink.</span></h1>
                    <p>
                        Welcome to Inkwell, a cozy little blog about code, design and slow living.
                        Log in to read every story and join the convo.
                    </p>
                    <div className="buttons">
                        <Link to="/blog" className="btn">Explore Blog</Link>
                        <Link to="/login" className="btn btn-outline">Login</Link>
                    </div>
            </section>

            <section className="features">
                <div className="card">
                    <h3>Read</h3>
                    <p>Short, thoughtful posts.</p>
                </div>
                <div className="card">
                    <h3>Comment</h3>
                    <p>Comment on posts after logging in.</p>
                </div>
                <div className="card">
                    <h3>Anywhere</h3>
                    <p>Works on desktop and mobile.</p>
                </div>
            </section>
        </div>
    )
}