import { configureStore } from '@reduxjs/toolkit';
// import authReducer from './authSlice';
import api from '../api/Axios';
import postsReducer from './postsSlice';

export default configureStore({
  reducer: { auth: authReducer, posts: postsReducer }
});
