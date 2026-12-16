import PostHeader from "./post/PostHeader";
import PostMedia from "./post/PostMedia";
import PostActions from "./post/PostActions";
import PostCaption from "./post/PostCaption";
import PostComments from "./post/PostComments";

export default function PostItem({ post, onLike, onSave }) {
  return (
    <article className="w-full mx-auto max-w-[470px]">
      {post.headerPlacement === "outside" && (
        <div className="mb-3 px-3">
          <PostHeader post={post} />
        </div>
      )}

      {/* Faz a chamada da mídia do post (e controla quando o header é overlay)*/}
      <PostMedia post={post} onLike={onLike} />

      {/* Faz a chamada para o componente dos botões de curtidas/comentários etc para cada post */}
      <PostActions post={post} onLike={onLike} onSave={onSave} />

      {/* Faz a chamada para o componente da legenda do post */}
      <PostCaption post={post} />

      {/* Faz a chamada para os comentários de usuários no post do author logado */}
      <PostComments post={post} />
    </article>
  );
}
