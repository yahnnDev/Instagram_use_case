import { useState } from "react";

export default function PostComments({ post }) {
  const [expanded, setExpanded] = useState(false);

  const hasMoreComments = post.comments.length > 2;
  const visibleComments = expanded ? post.comments : post.comments.slice(-2);

  return (
    <div className="mt-2 px-3 text-sm">
      {hasMoreComments && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mb-1 text-gray-500"
        >
          Ver todos os {post.comments.length} comentários
        </button>
      )}
      {visibleComments.map((comment) => (
        <p key={comment.id}>
          <span className="font-semibold">{comment.username}</span>{" "}
          <span>{comment.text}</span>
        </p>
      ))}
    </div>
  );
}
