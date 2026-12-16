import {
  FiHeart,
  FiMessageCircle,
  FiRepeat,
  FiSend,
  FiBookmark,
} from "react-icons/fi";
import formatCount from "../../utils/formatCount";
import { RiHeartFill, RiBookmarkFill } from "react-icons/ri";

export default function PostActions({ post, onLike, onSave }) {
  return (
    <div className="mt-3 flex items-center justify-between px-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onLike(post.id)}
          aria-pressed={post.liked}
          aria-label={post.liked ? "Descurtir" : "Curtir"}
          className="flex items-center gap-1"
        >
          {post.liked ? (
            <RiHeartFill size={22} className="text-red-500" />
          ) : (
            <FiHeart size={22} />
          )}
          <span>{formatCount(post.counts.likes + (post.liked ? 1 : 0))}</span>
        </button>

        <button type="button" className="flex items-center gap-1">
          <FiMessageCircle size={22} />
          <span>{formatCount(post.comments.length)}</span>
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

      <button
        type="button"
        onClick={() => onSave(post.id)}
        aria-pressed={post.saved}
        aria-label={post.saved ? "Remover dos salvos" : "Salvar publicação"}
      >
        {post.saved ? <RiBookmarkFill size={22} /> : <FiBookmark size={22} />}
      </button>
    </div>
  );
}
