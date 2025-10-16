import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from '../auth/axiosInstance.js';

// -- получить Все Posts --
export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts',
    async (_, ThunkAPI) => {
        try {
            const response = await axiosInstance.get(`/post/`);
            return response.data;
        } catch (err) {
            return ThunkAPI.rejectWithValue(err.response?.data || 'Ошибка загрузки постов');
        }
    }
);

// -- Лаки --
export const likePost = createAsyncThunk(
    'posts/likePost',
    async (postId, ThunkAPI) => {
        try {
            const response = await axiosInstance.post(
                `/post/${postId}/like/`);
            return { postId, ...response.data };
        } catch (err) {
            return ThunkAPI.rejectWithValue(err.response?.data || 'Ошибка Лайка');
        }
    }
);

// -- Убрать лайки --
export const unLikePost = createAsyncThunk(
    'posts/unLikePost',
    async (postId, ThunkAPI) => {
        try {
            const response = await axiosInstance.post(
                `/post/${postId}/unlike/`,);
            return { postId, ...response.data };
        } catch (err) {
            return ThunkAPI.rejectWithValue(err.response?.data || "ошибка убрать лайк")
        }
    }
);


const PostSlice = createSlice({
    name: 'posts',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = 'failed',
                state.error = action.payload;
            });
        
        builder.addCase(likePost.fulfilled, (state, action) => {
            const post = state.items.find(p => p.id == action.payload.postId);
            if (post) {
                post.likes_count += 1;
            }
        })
        builder.addCase(unLikePost.fulfilled, (state, action) => {
            const post = state.items.find(p => p.id === action.payload.postId);
            if (post && post.likes_count > 0) {
                post.likes_count -= 1;
            }    
        });
    }
})

export default PostSlice.reducer;


