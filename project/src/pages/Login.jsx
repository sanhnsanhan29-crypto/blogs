// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux'
// import { login } from '../store/authSlice'
// import { useNavigate } from 'react-router-dom'

// export default function Login(){
//   const [form, setForm] = useState({ email: '', password: ''});
//   const dispatch = useDispatch();
//   const nav = useNavigate();

//   async function submit(e){
//     e.preventDefault();
//     await dispatch(login(form));
//     nav('/');
//   }

//   return (
//     <div className="container-max px-4 py-8">
//       <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
//         <h3 className="text-2xl font-semibold mb-4">Sign in</h3>
//         <form onSubmit={submit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium mb-1">Email</label>
//             <input className="w-full border rounded px-3 py-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">Password</label>
//             <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
//           </div>
//           <div className="text-right">
//             <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">Login</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { login } from '../store/authSlice'
import { login } from '../store/Authslice'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const dispatch = useDispatch()
  const nav = useNavigate()
  const error = useSelector(s => s.auth.error)

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      await dispatch(login(form)).unwrap()
      nav('/') // go to homepage
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="container-max px-4 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h3 className="text-2xl font-semibold mb-4">Login</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-600">{error}</div>}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2"
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full border rounded px-3 py-2"
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <div className="text-right">
            <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
