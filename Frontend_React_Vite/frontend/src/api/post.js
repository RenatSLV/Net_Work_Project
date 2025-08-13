// src/api/post.js
import API from './api';

export const getPosts = () => API.get('post/');
export const createPost = (postData) => API.post('post/', postData);
export const deletePost = (postId) => API.delete(`post/${postId}/`);
export const updatePost = (postId, data) => API.put(`post/${postId}/`, data);
