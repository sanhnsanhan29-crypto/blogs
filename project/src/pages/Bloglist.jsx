import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, deletePost } from '../store/PostsSlice'
import { Link } from 'react-router-dom'

export default function BlogList() {
  const dispatch = useDispatch()
  const posts = useSelector(state => state.posts.items)

  // Dummy logged-in user
  const auth = { user: { id: '123', name: 'Alice' }, token: 'demo' }

  useEffect(() => { dispatch(fetchPosts()) }, [dispatch])

  return (
    <div className="container-max px-4 py-8">
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-semibold">All Posts</h2>
        {auth.token && <Link to="/posts/create" className="px-3 py-1 bg-slate-800 text-white rounded">Create</Link>}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map(p => (
          <article key={p._id} className="bg-white rounded-lg shadow p-5">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-sm text-slate-500 mb-3">By: {p.authorId?.name}</p>
            <p className="text-slate-700 mb-4">{p.content}</p>
            <div className="flex justify-between items-center">
              <Link className="text-sm text-indigo-600" to={`/posts/${p._id}`}>Read →</Link>
              <div className="space-x-2">
                <Link className="text-sm px-2 py-1 border rounded" to={`/posts/edit/${p._id}`}>Edit</Link>
                <button className="text-sm px-2 py-1 bg-red-600 text-white rounded" onClick={() => dispatch(deletePost(p._id))}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
