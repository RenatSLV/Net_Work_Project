import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { likePost, unlikePost } from "../store/slice/PostSlice.js";
import CommentSection from "../components/CommentSection.jsx";
import { fetchComments } from "../store/slice/commentsSlice";
import { MessageCircle } from "lucide-react";

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return "только что";
  if (diff < 3600) return `${Math.floor(diff / 60)} мин назад`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} ч назад`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} дн назад`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)} мес назад`;
  return `${Math.floor(diff / 31536000)} г назад`;
}

export default function PostCard({ post }) {
  const dispatch = useDispatch();
  const [isLiked, setIsLiked] = React.useState(post.is_liked);
  const [likesCount, setLikesCount] = React.useState(post.likes_count);
  const [openComments, setOpenComments] = useState(false);

  // Получаем комментарии для этого поста
  const comments = useSelector((state) => state.comments.byPost[post.id] ?? []);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount((prev) => prev - 1);
      setIsLiked(false);
      dispatch(unlikePost(post.id));
    } else {
      setLikesCount((prev) => prev + 1);
      setIsLiked(true);
      dispatch(likePost(post.id));
    }
  };

  return (
    <motion.div className="w-[750px] h-auto p-6 rounded-[15px] shadow flex flex-col gap-2 items-start justify-center cursor-pointer bg-white">
      {post.content && <p className="text-[#1e293b]">{post.content}</p>}

      {post.image && (
        <img
          className="rounded-[15px] object-cover w-full max-h-[400px]"
          src={post.image}
          alt="post"
        />
      )}

      <div className="w-full flex items-center justify-between mt-2">
        <div className="flex gap-5">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 transition duration-300 ${
              isLiked ? "text-[#ef4444]" : "text-[#64748b]"
            }`}
          >
            <Heart
              className={`w-[18px] h-[18px] transition ${
                isLiked ? "fill-[#ef4444]" : ""
              }`}
            />
            {likesCount}
          </button>

          <button
            onClick={() => setOpenComments(true)}
            className="flex gap-2 items-center text-[#64748b]"
          >
            <MessageCircle className="w-[16px]" />
            <span>{post.comments_count}</span> {/* Вот количество комментариев */}
          </button>

          {/* Модальное окно */}
          <CommentSection
            postId={post.id}
            isOpen={openComments}
            onClose={() => setOpenComments(false)}
          />
        </div>
        <p className="text-[#64748b] text-sm">{timeAgo(post.created_at)}</p>
      </div>
    </motion.div>
  );
}