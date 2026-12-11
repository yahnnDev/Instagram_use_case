export default function PostCaption({ post }) {
  return (
    <p className="mt-2 px-3 text-sm leading-5">
      <span className="mr-1 font-semibold">{post.user.username}</span>
      <span>{post.caption}</span>
    </p>
  );
}
