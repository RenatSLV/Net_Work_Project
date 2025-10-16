import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Send, Heart, Trash  } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchComments, addComment, toggleCommentLike, deleteComment  } from "../store/slice/commentsSlice";


export default function CommentSection({ postId, isOpen, onClose }) {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const profile = useSelector((state) => state.profile?.data);
  const comments = useSelector(state => state.comments.byPost[postId]) || [];

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchComments(postId));
    }
  }, [dispatch, postId, isOpen]);

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addComment({ postId, text }));
    setText("");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* Задний полупрозрачный фон */}
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Правая панель */}
      <motion.div
        className="fixed top-0 right-0 w-[420px] h-full bg-white shadow-2xl z-50 flex flex-col"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        {/* Шапка */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <p className="text-[18px] font-semibold text-[#334155]">
            Комментарии ({comments.length})
          </p>
          <button onClick={onClose} className="hover:bg-gray-100 p-2 rounded-full transition">
            <X className="w-5 h-5 text-[#64748b]" />
          </button>
        </div>

        {/* Список комментариев */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center bg-[#f8fafc] rounded-[12px] p-3 mb-3 shadow-sm"
              >
                <div>
                  <p className="font-semibold text-[#1e293b]">
                    {comment.author?.username || "Пользователь"}
                  </p>
                  <p className="text-[#475569] text-[14px]">{comment.text}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() =>
                      dispatch(toggleCommentLike({ commentId: comment.id, isLiked: comment.is_liked }))
                    }
                    className={`flex items-center gap-1 ${comment.is_liked ? "text-[#ef4444]" : "text-[#64748b]"}`}
                  >
                    <Heart
                      className={`w-[14px] h-[14px] ${comment.is_liked ? "fill-[#ef4444]" : ""}`}
                    />
                    {comment.likes_count}
                  </button>
                  <button
                    onClick={() => dispatch(deleteComment({ commentId: comment.id }))}
                    className="text-red-500 text-sm ml-2 hover:underline"
                  >
                    <Trash className="w-[14px]" /> 
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-[#94a3b8]">
              <Send className="w-[45px] h-[45px] opacity-70" />
              <p className="text-[16px] font-medium mt-3">Пока нет комментариев</p>
              <p className="text-[14px]">Будьте первым, кто оставит комментарий!</p>
            </div>
          )}
        </div>

        {/* Ввод нового комментария */}
        <div className="p-3 border-t border-gray-200 bg-[#f9fafb] flex items-center gap-3">
          <img
            src={profile?.avatar}
            alt="avatar"
            className="w-[38px] h-[38px] rounded-full object-cover"
          />
          <div className="flex-1 flex items-center bg-white rounded-[12px] px-3 py-2 shadow-inner">
            <input
              type="text"
              placeholder="Добавить комментарий..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full text-[14px] outline-none"
              maxLength={280}
            />
            <button
              onClick={handleAdd}
              disabled={!text.trim()}
              className="flex items-center gap-1 text-[#3b82f6] hover:text-[#2563eb] transition"
            >
              <Send className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
