import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'
import posts from '../posts.js'

export default function Post() {
  const { id } = useParams()
  const { user } = useAuth()
  const post = posts.find((p) => p.id === Number(id))

  const [comments, setComments] = useState([])
  const [text, setText] = useState('')

  function addComment(e) {
    e.preventDefault()
    if (!text.trim()) return
    setComments([...comments, { name: user.name, text }])
    setText('')
  }

  if (!post) return <p className="page">Post not found.</p>

  return (
    <div className="page">
      <h1>{post.title}</h1>
      <p>{post.text}</p>

      <h2>Comments</h2>
      {comments.map((c, i) => (
        <p key={i} className="comment"><b>{c.name}:</b> {c.text}</p>
      ))}

      {user ? (
        <form onSubmit={addComment} className="comment-form">
          <textarea
            placeholder="Write a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit">Post Comment</button>
        </form>
      ) : (
        <p className="error">
          Please <Link to="/login">log in</Link> to write a comment.
        </p>
      )}
    </div>
  )
}