import { useState } from "react";

export default function PostCaption({ post }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <p className="mt-2 px-3 text-sm leading-5">
      <span className="mr-1 font-semibold">{post.user.username}</span>
      <span>
        {!expanded && post.caption.length > 80 ? (
          <>
            {post.caption.slice(0, 80)}{" "}
            <button type="button" onClick={() => setExpanded(true)}>
              ... mais
            </button>
          </>
        ) : (
          post.caption
        )}
      </span>
    </p>
  );
}
