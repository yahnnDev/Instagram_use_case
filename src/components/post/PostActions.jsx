import {
  FiHeart,
  FiMessageCircle,
  FiRepeat,
  FiSend,
  FiBookmark,
} from "react-icons/fi";
import formatCount from "../../utils/formatCount";
import { useState } from "react";
import { RiHeartFill } from "react-icons/ri";

export default function PostActions({ post }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="mt-3 flex items-center justify-between px-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setIsLiked((currentIsLiked) => !currentIsLiked)}
          aria-pressed={isLiked}
          aria-label={isLiked ? "Descurtir" : "Curtir"}
          className="flex items-center gap-1"
        >
          {isLiked ? (
            <RiHeartFill size={22} className="text-red-500" />
          ) : (
            <FiHeart size={22} />
          )}
          <span>{formatCount(post.counts.likes + (isLiked ? 1 : 0))}</span>
        </button>

        <button type="button" className="flex items-center gap-1">
          <FiMessageCircle size={22} />
          <span>{formatCount(post.counts.comments)}</span>
        </button>

        <button type="button" className="flex items-center gap-1">
          <FiRepeat size={22} />
          <span>{formatCount(post.counts.reposts)}</span>
        </button>

        <button type="button" className="flex items-center gap-1">
          <FiSend size={22} />
          <span>{formatCount(post.counts.shares)}</span>
        </button>
      </div>

      <button type="button" aria-label="Salvar publicação">
        <FiBookmark size={22} />
      </button>
    </div>
  );
}
