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

export function addComment(post, comment) {
  return {
    ...post,
    comments: [...post.comments, comment],
  };
}
