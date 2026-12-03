import React, { useState } from 'react';
import { X, Heart, Send } from 'lucide-react';
import { CommentItem } from '../../types/animation';
import { MOCK_REELS_COMMENTS } from '../../services/scriptData';

interface CommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommentsDrawer: React.FC<CommentsDrawerProps> = ({ isOpen, onClose }) => {
  const [comments, setComments] = useState<CommentItem[]>(MOCK_REELS_COMMENTS);
  const [newCommentText, setNewCommentText] = useState('');
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const handleToggleLike = (id: string) => {
    setLikedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: CommentItem = {
      id: `c_${Date.now()}`,
      user: 'Sen (Kullanıcı)',
      handle: '@sen',
      avatarColor: '#f59e0b',
      likes: 1,
      timeAgo: 'Şimdi',
      comment: newCommentText.trim(),
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end animate-fadeIn">
      <div
        className="w-full h-[65%] bg-stone-900 border-t border-stone-800 rounded-t-2xl flex flex-col overflow-hidden shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-4 py-3 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white">Yorumlar</span>
            <span className="text-xs font-semibold text-stone-400">({comments.length})</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comment List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {comments.map((item) => {
            const isLiked = likedMap[item.id];
            return (
              <div key={item.id} className="flex items-start justify-between gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-white text-[10px] shrink-0"
                    style={{ backgroundColor: item.avatarColor }}
                  >
                    {item.user.charAt(0)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-200">{item.user}</span>
                      <span className="text-[10px] text-stone-500">{item.timeAgo}</span>
                    </div>
                    <p className="text-stone-300 leading-relaxed">{item.comment}</p>
                  </div>
                </div>

                {/* Comment Like button */}
                <button
                  onClick={() => handleToggleLike(item.id)}
                  className="flex flex-col items-center text-stone-500 hover:text-red-400 shrink-0 transition-colors"
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  <span className="text-[9px] mt-0.5">{item.likes + (isLiked ? 1 : 0)}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Add Comment Input */}
        <form onSubmit={handleAddComment} className="p-3 border-t border-stone-800 bg-stone-950 flex items-center gap-2">
          <input
            type="text"
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            placeholder="Yorum ekle (ör: Üç aya uzamaz o abi...)"
            className="flex-1 bg-stone-900 border border-stone-800 rounded-full px-4 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!newCommentText.trim()}
            className="w-8 h-8 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center disabled:opacity-40 transition-opacity hover:bg-amber-400"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
