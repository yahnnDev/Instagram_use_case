import Avatar from "../Avatar";
import timeAgo from "../../utils/timeAgo";

export default function PostHeader({ post }) {
  return (
    <div
      className={`flex items-center gap-3 ${
        post.headerPlacement === "overlay" ? "text-white" : "text-slate-900"
      }`}
    >
      <Avatar
        src={post.user.avatar}
        alt={`Foto de perfil de ${post.user.displayName}`}
        size="md"
      />

      <span className="font-semibold">{post.user.displayName}</span>

      <time
        dateTime={post.createdAt}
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
}
