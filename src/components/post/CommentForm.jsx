import { useState } from "react";
import { useRef } from "react";

export default function CommentForm({ post, onComment }) {
  const [comment, setComment] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (!canPublish) return;

    onComment(post.id, comment.trim());
    setComment("");
    inputRef.current.focus();
  }

  // Check whether the input contains publishable text.
  const canPublish = comment.trim().length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 flex items-center gap-2 border-t border-zinc-200 px-3 py-2"
    >
      <input
        type="text"
        placeholder="Adicione um comentário..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="min-w-0 flex-1 bg-transparent px-0 py-1 text-sm placeholder:text-zinc-400 focus:outline-none"
        ref={inputRef}
      />
      <button
        type="submit"
        disabled={!canPublish}
        className="shrink-0 bg-transparent px-0 py-1 text-sm font-semibold text-sky-500 disabled:text-sky-300"
      >
        Publicar
      </button>
    </form>
  );
}
