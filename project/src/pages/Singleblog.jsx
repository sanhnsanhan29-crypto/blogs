
import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function SingleBlog() {
  const { id } = useParams()
  const post = useSelector(s => s.posts.items.find(p => p._id === id))

  if (!post) return <div className="p-4">Post not found</div>

  return (
    <div className="container-max px-4 py-8">
      <article className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-2">{post.title}</h1>
        <p className="text-sm text-slate-500 mb-4">By: {post.authorId?.name}</p>
        <div className="mb-4">{post.content}</div>
      </article>
    </div>
  )
}
