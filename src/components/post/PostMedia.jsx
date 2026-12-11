import PostHeader from "./PostHeader";

export default function PostMedia({ post }) {
  return (
    <div className="relative">
      <img
        src={post.media.src}
        alt={post.media.alt}
        className="block w-full rounded object-cover"
      />

      {post.headerPlacement === "overlay" && (
        <div className="absolute left-3 top-3">
          <PostHeader post={post} />
        </div>
      )}
    </div>
  );
}
