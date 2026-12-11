import {
  FiHeart,
  FiMessageCircle,
  FiRepeat,
  FiSend,
  FiBookmark,
} from "react-icons/fi";
import formatCount from "../../utils/formatCount";

export default function PostActions({ post }) {
  return (
    <div className="mt-3 flex items-center justify-between px-3">
      <div className="flex items-center gap-4">
        <button type="button" className="flex items-center gap-1">
          <FiHeart size={22} />
          <span>{formatCount(post.counts.likes)}</span>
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
