
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Dummy data for front-end demo
const dummyPosts = [
  {
    _id: '1',
    title: 'My First Blog Post',
    content: 'Welcome to my blog! This is a demo post to show content in front-end.',
    authorId: { _id: '123', name: 'Alice' },
    likes: ['123'],
    comments: [{ _id: 'c1', userId: { name: 'Bob' }, message: 'Nice post!' }],
  },
  {
    _id: '2',
    title: 'React Tips & Tricks',
    content: 'React is amazing! Here are some tips to make your life easier...',
    authorId: { _id: '124', name: 'Bob' },
    likes: [],
    comments: [],
  },
]

export const fetchPosts = createAsyncThunk('posts/fetchAll', async () => {
  return dummyPosts
})

export const createPost = createAsyncThunk('posts/create', async (payload) => {
  payload._id = Date.now().toString()
  payload.authorId = { _id: '123', name: 'Alice' }
  payload.likes = []
  payload.comments = []
  return payload
})

export const updatePost = createAsyncThunk('posts/update', async ({ id, data }) => {
  data._id = id
  return data
})

export const deletePost = createAsyncThunk('posts/delete', async (id) => id)

export const likePost = createAsyncThunk('posts/like', async (id) => {
  return { id, likes: ['123', '456'] }
})

export const unlikePost = createAsyncThunk('posts/unlike', async (id) => {
  return { id, likes: [] }
})

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: dummyPosts, current: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => { state.items = action.payload })
      .addCase(createPost.fulfilled, (state, action) => { state.items.unshift(action.payload) })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.items = state.items.map(p => p._id === action.payload._id ? action.payload : p)
        state.current = action.payload
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p._id !== action.payload)
        state.current = null
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const p = state.items.find(x => x._id === action.payload.id)
        if (p) p.likes = action.payload.likes
        if (state.current?._id === action.payload.id) state.current.likes = action.payload.likes
      })
      .addCase(unlikePost.fulfilled, (state, action) => {
        const p = state.items.find(x => x._id === action.payload.id)
        if (p) p.likes = action.payload.likes
        if (state.current?._id === action.payload.id) state.current.likes = action.payload.likes
      })
  },
})

export default postsSlice.reducer
