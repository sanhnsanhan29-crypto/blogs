
// import { configureStore } from '@reduxjs/toolkit'
// import authReducer from './Authslice'
// import postsReducer from './PostsSlice'

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     posts: postsReducer,
//   },
// })
import { configureStore } from '@reduxjs/toolkit'
// import authReducer from './authSlice'
import authReducer from './Authslice'
import postsReducer from './PostsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
  },
})
