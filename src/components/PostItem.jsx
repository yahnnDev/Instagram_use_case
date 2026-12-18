import PostHeader from "./post/PostHeader";
import PostMedia from "./post/PostMedia";
import PostActions from "./post/PostActions";
import PostCaption from "./post/PostCaption";
import PostComments from "./post/PostComments";
import CommentForm from "./post/CommentForm";

export default function PostItem({ post, onLike, onSave, onComment }) {
  return (
    <article className="w-full mx-auto max-w-[470px]">
      {post.headerPlacement === "outside" && (
        <div className="mb-3 px-3">
          <PostHeader post={post} />
        </div>
      )}

      {/* Render the post media and handle an overlaid header. */}
      <PostMedia post={post} onLike={onLike} />

      {/* Render the action buttons for this post. */}
      <PostActions post={post} onLike={onLike} onSave={onSave} />

      {/* Render the post caption. */}
      <PostCaption post={post} />

      {/* Render the comments for this post. */}
      <PostComments post={post} />

      {/* Render the comment form. */}
      <CommentForm post={post} onComment={onComment} />
    </article>
  );
}
