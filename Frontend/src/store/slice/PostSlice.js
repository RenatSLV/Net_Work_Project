import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../auth/axiosInstance";

// --- Лайк поста ---
export const likePost = createAsyncThunk(
    'post/likePost',
    async (postId, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(`/post/${postId}/like/`);
            return { postId, action: 'like' };
        } catch (err) {
            return rejectWithValue(err.response?.data || 'Ошибка при лайке поста');
        }
    }
);


// --- Убрать лайк ---
export const unlikePost = createAsyncThunk(
  "posts/unlikePost",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/post/${postId}/unlike/`);
      return { postId, action: "unlike" };
    } catch (err) {
      return rejectWithValue(err.response?.data || "Ошибка при снятии лайка");
    }
  }
);


const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Лайки
      .addCase(likePost.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p.id === action.payload.postId);
        if (post) post.likes_count += 1;
      })
      .addCase(unlikePost.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p.id === action.payload.postId);
        if (post && post.likes_count > 0) post.likes_count -= 1;
      });
  },
});

export default postsSlice.reducer;