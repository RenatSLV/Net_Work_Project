import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../auth/axiosInstance";

// Получить комментарии к посту
export const fetchComments = createAsyncThunk(
  "comments/fetchComments",
  async (postId, { rejectWithValue }) => {
    try {
      // 🔹 У тебя в viewset есть action post_comments
      // поэтому лучше использовать /comments/post_comments/?post_id={id}
      const response = await axiosInstance.get(`/comments/post_comments/?post_id=${postId}`);
      return { postId, comments: response.data };
    } catch (err) {
      console.error("Ошибка при загрузке комментариев:", err.response?.data || err.message);
      return rejectWithValue("Ошибка загрузки комментариев");
    }
  }
);

// Добавить комментарий
export const addComment = createAsyncThunk(
  "comments/addComment",
  async ({ postId, text }, { rejectWithValue }) => {
    try {
      // 🔹 POST запрос к /comments/
      const response = await axiosInstance.post("/comments/", {
        text,
        post: postId,
      });
      return { postId, comment: response.data };
    } catch (err) {
      console.error("Ошибка при добавлении комментария:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || "Ошибка при добавлении комментария");
    }
  }
);

// Лайк/анлайк комментария
export const toggleCommentLike = createAsyncThunk(
  "comments/toggleCommentLike",
  async ({ commentId, isLiked }, { rejectWithValue }) => {
    try {
      const url = isLiked
        ? `/comments/${commentId}/unlike/`
        : `/comments/${commentId}/like/`;
      await axiosInstance.post(url);
      return { commentId, isLiked: !isLiked };
    } catch (err) {
      console.error("Ошибка при лайке:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || "Ошибка при лайке");
    }
  }
);


// Удаление комента  
export const deleteComment = createAsyncThunk(
  "comments/deleteComment",
  async ({ commentId }, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/comments/${commentId}/`);
      return commentId;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const commentsSlice = createSlice({
  name: "comments",
  initialState: {
    byPost: {}, // постId: [комменты]
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- Загрузка комментариев ---
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        const { postId, comments } = action.payload;
        state.loading = false;
        state.byPost[postId] = comments;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Добавление комментария ---
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment } = action.payload;
        if (!state.byPost[postId]) state.byPost[postId] = [];
        // Добавляем комментарий в начало списка
        state.byPost[postId].unshift(comment);
      })

      // --- Лайк/анлайк ---
      .addCase(toggleCommentLike.fulfilled, (state, action) => {
        const { commentId, isLiked } = action.payload;
        for (const postId in state.byPost) {
          const comment = state.byPost[postId].find((c) => c.id === commentId);
          if (comment) {
            comment.is_liked = isLiked;
            comment.likes_count += isLiked ? 1 : -1;
            break;
          }
        }
      })

      // удаление комментария
      .addCase(deleteComment.fulfilled, (state, action) => {
        const commentId = action.payload;
        for (let postId in state.byPost) {
          state.byPost[postId] = state.byPost[postId].filter(
            (c) => c.id !== commentId
          );
        }
      });
  },
});

export default commentsSlice.reducer;
