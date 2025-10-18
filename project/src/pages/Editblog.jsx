// import React, { useState, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { useNavigate, useParams } from 'react-router-dom'
// import { createPost, updatePost } from '../store/postsSlice'

// export default function EditBlog({ edit }) {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const { id } = useParams()
//   const posts = useSelector(s => s.posts?.items || [])
//   const currentPost = posts.find(p => p._id === id) || { title: '', content: '' }

//   const [form, setForm] = useState({ title: '', content: '' })

//   useEffect(() => {
//     if (edit && currentPost) setForm({ title: currentPost.title, content: currentPost.content })
//   }, [edit, currentPost])

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (edit) {
//       dispatch(updatePost({ id, data: form }))
//     } else {
//       dispatch(createPost(form))
//     }
//     navigate('/')
//   }

//   return (
//     <div className="max-w-xl mx-auto p-4">
//       <h2 className="text-xl font-bold mb-4">{edit ? 'Edit Post' : 'Create Post'}</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input type="text" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-2 border rounded"/>
//         <textarea placeholder="Content" value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="w-full p-2 border rounded h-40"/>
//         <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">{edit ? 'Update' : 'Create'}</button>
//       </form>
//     </div>
//   )
// }
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { createPost, updatePost } from '../store/PostsSlice'

export default function EditBlog({ edit }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const posts = useSelector(s => s.posts.items || [])
  const currentPost = posts.find(p => p._id === id) || { title: '', content: '' }

  const [form, setForm] = useState({ title: '', content: '' })

  useEffect(() => {
    if (edit) setForm({ title: currentPost.title, content: currentPost.content })
  }, [edit, currentPost])

  const handleSubmit = e => {
    e.preventDefault()
    if (edit) dispatch(updatePost({ id, data: form }))
    else dispatch(createPost(form))
    navigate('/') // go back to blog list
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">{edit ? 'Edit Post' : 'Create Post'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
          className="w-full p-2 border rounded h-40"
          required
        />
        <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">
          {edit ? 'Update' : 'Create'}
        </button>
      </form>
    </div>
  )
}
