// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import courseReducer from './courseSlice'
import lectureReducer from './lectureSlice'
export const store = configureStore({
  reducer: {
    auth: authReducer, 
    course:courseReducer,
    lecture:lectureReducer
  },
});
