import {
  FiHeart,
  FiMessageCircle,
  FiRepeat,
  FiSend,
  FiBookmark,
} from "react-icons/fi";
import timeAgo from "../utils/timeAgo";
import formatCount from "../utils/formatCount";

export default function PostItem({ post }) {
  {
    /* função do cabeçalho onde controla onde os dados do usuário será colocado, dentro ou fora da imagem */
  }
  const postHeader = (
    <div
      className={`flex items-center gap-3 ${
        post.headerPlacement === "overlay" ? "text-white" : "text-slate-900"
      }`}
    >
      <img
        src={post.user.avatar}
        alt={`Foto de perfil de ${post.user.displayName}`}
        className="h-8 w-8 rounded-full object-cover"
      />

      <span className="font-semibold">{post.user.displayName}</span>

      <time
        className={
          post.headerPlacement === "overlay"
            ? "text-sm text-white/80"
            : "text-sm text-gray-500"
        }
      >
        {timeAgo(post.createdAt)}
      </time>
    </div>
  );

  return (
    <article className="w-full mx-auto max-w-[470px]">
      {post.headerPlacement === "outside" && (
        <div className="mb-3 px-3">{postHeader}</div>
      )}

      <div className="relative">
        <img
          src={post.media.src}
          alt={post.media.alt}
          className="block w-full rounded object-cover"
        />

        {post.headerPlacement === "overlay" && (
          <div className="absolute left-3 top-3">{postHeader}</div>
        )}
      </div>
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
      <p className="mt-2 text-sm leading-5 px-3">
        <span className="mr-1 font-semibold">{post.user.username}</span>
        <span>{post.caption}</span>
      </p>
    </article>
  );
}
