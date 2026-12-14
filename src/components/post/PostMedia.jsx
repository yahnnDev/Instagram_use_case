import { useState } from "react";
import PostHeader from "./PostHeader";
import { RiHeartFill } from "react-icons/ri";

export default function PostMedia({ post, onLike }) {
  const [showHeart, setShowHeart] = useState(false);

  return (
    <div className="relative">
      <img
        src={post.media.src}
        alt={post.media.alt}
        className="block w-full rounded object-cover"
        onDoubleClick={() => {
          if (!post.liked) onLike(post.id);
          setShowHeart(true);
        }}
      />

      {showHeart && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center motion-safe:animate-heart-pop motion-reduce:animate-heart-static"
          onAnimationEnd={() => setShowHeart(false)}
        >
          <RiHeartFill size={96} className="text-white drop-shadow-lg" />
        </div>
      )}

      {post.headerPlacement === "overlay" && (
        <div className="absolute left-3 top-3">
          <PostHeader post={post} />
        </div>
      )}
    </div>
  );
}
