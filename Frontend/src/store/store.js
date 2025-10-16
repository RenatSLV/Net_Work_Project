import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../store/auth/authSlice.js';
import resetReducer from '../store/slice/ResetPasswordSlice.js'; 
import postReducer from '../store/slice/HomePostsSlice.js';
import profileReducer from '../store/slice/Profile.js';
import commentReducer from '../store/slice/commentsSlice.js';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        resetPassword: resetReducer, 
        posts: postReducer,
        profile: profileReducer,
        comments: commentReducer,
    },
});
