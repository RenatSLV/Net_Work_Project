import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from '../auth/axiosInstance.js';
import { act } from "react";


// --- Получить свой профиль ---
export const fetchProfile = createAsyncThunk(
    'profile/fetchProfile',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/profile/me/`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Ошибка не известна");
        }
    }
);


// --- Получить подписчиков (followers) ---
export const fetchFollowers = createAsyncThunk(
    'profile/fetchFollowers',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/follows/my_followers/`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Ошибка при загрузке подписчиков");
        }
    }
);


// --- Получить список, на кого подписан пользователь (following) ---
export const fetchFollowing = createAsyncThunk(
    'profile/fetchFollowing',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/follows/my_following/`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Ошибка при загрузке подписок");
        }
    }
);


// --- Получить список постов и их инфу (posts) ---
export const fetchPosts = createAsyncThunk(
    'profile/fetchPosts',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/post/my_posts/`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Ошибка при получение постов");
        }
    }
);



const profileSlice = createSlice({
    name: 'profile',
    initialState: {
        data: null,
        followers: [],
        following: [],
        posts: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // --- Профиль ---
            .addCase(fetchProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // --- Подписчики ---
            .addCase(fetchFollowers.fulfilled, (state, action) => {
                state.followers = action.payload;
            })
            .addCase(fetchFollowers.rejected, (state, action) => {
                state.error = action.payload;
            })

            // --- Подписки ---
            .addCase(fetchFollowing.fulfilled, (state, action) => {
                state.following = action.payload;
            })
            .addCase(fetchFollowing.rejected, (state, action) => {
                state.error = action.payload;
            })

            // --- Посты ---
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.posts = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.error = action.payload;
            });
    },
});

export default profileSlice.reducer;
