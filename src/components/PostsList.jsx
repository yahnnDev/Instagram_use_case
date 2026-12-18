// #region IMPORTS
import PostItem from "./PostItem";

//#endregion IMPORTS

export default function PostsList({ posts, onLike, onSave, onComment }) {
  return (
    <div className="flex w-full flex-col gap-6">
      {/* Render one PostItem for each post received through props. */}
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          onLike={onLike}
          onSave={onSave}
          onComment={onComment}
        />
      ))}
    </div>
  );
}
