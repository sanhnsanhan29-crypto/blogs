
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Dummy users for frontend demo
const dummyUsers = [
  { id: '123', name: 'sanhan', email: 'admin@example.com', password: '1234' },
  { id: '124', name: 'Bob', email: 'bob@example.com', password: '1234' },
]

// Async Thunks
export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const user = dummyUsers.find(u => u.email === email && u.password === password)
  if (!user) throw new Error('Invalid credentials')
  return { user, token: 'demo-token' } // dummy token
})

export const register = createAsyncThunk('auth/register', async ({ name, email, password }) => {
  const exists = dummyUsers.find(u => u.email === email)
  if (exists) throw new Error('User already exists')
  const newUser = { id: Date.now().toString(), name, email, password }
  dummyUsers.push(newUser)
  return { user: newUser, token: 'demo-token' }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: localStorage.getItem('token') || null, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.error.message
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.error.message
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
