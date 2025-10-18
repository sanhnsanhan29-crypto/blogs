import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { register } from '../store/authSlice'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [form, setForm] = useState({ name: '', email: '', password: ''});
  const dispatch = useDispatch();
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    await dispatch(register(form));
    nav('/');
  }

  return (
    <div className="container-max px-4 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h3 className="text-2xl font-semibold mb-4">Create account</h3>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input className="w-full border rounded px-3 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input className="w-full border rounded px-3 py-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          </div>
          <div className="text-right">
            <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">Register</button>
          </div>
        </form>
      </div>
    </div>
  )
}
