import { Link } from 'react-router-dom'
import posts from '../posts.js'

export default function Blog() {
    return (
        <div className="page">
            <h1>Blog Posts</h1>
            <div className="features">
                {posts.map((post) => (
                    <Link to={`/blog/${post.id}`} key={post.id} className="card">
                        <h3>{post.title}</h3>
                        <p>{post.text}</p>
                    </Link>
                ))}             
            </div>
        </div>
    )
}           