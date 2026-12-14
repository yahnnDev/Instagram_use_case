export function toggleLike(post) {
  return {
    ...post,
    liked: !post.liked,
  };
}

export function toggleSave(post) {
  return {
    ...post,
    saved: !post.saved,
  };
}
