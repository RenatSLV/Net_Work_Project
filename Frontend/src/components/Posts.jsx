import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, likePost, unLikePost } from "../store/slice/HomePostsSlice";
import { fetchUser } from "../store/auth/authSlice";

export default function Posts() {
    const dispatch = useDispatch();
    const { items, status } = useSelector((state) => state.posts);
    const { user, loading, error } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchPosts());
        dispatch(fetchUser());
    }, [dispatch]);

    if (status === 'loading') return <p>Загрузка</p>

    return (
        <>
            <div>
                {items.map(post => (
                    <div key={post.id} className="border p-3 mb-2 rounded">
                    <p><b>{post.author.username}</b></p>
                    <p>{post.content}</p>
                    {post.image && <img src={post.image} alt="" width="200" />}
                    <div className="flex gap-2 mt-2">
                        <button onClick={() => dispatch(likePost(post.id))}>❤️ {post.likes_count}</button>
                        <button onClick={() => dispatch(unLikePost(post.id))}>💔</button>
                    </div>
                    </div>
                ))}
            </div>
        </>
    );
}
