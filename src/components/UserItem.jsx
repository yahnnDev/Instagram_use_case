import Avatar from "./Avatar";

export default function UserItem({ user, savedCount }) {
  const isLoggedUser = user.type === "logged";

  const mutualFriends = user.mutual_friends ?? [];
  const subtitle =
    mutualFriends.length > 0
      ? `Seguido por ${mutualFriends.join(", ")}`
      : "Sugestões para você";

  return (
    <div className="flex w-full items-center gap-3">
      <div className="h-14 w-14 shrink-0 rounded-full border-2 border-zinc-200 p-0.5">
        <Avatar
          src={user.avatar}
          alt={`Foto de perfil de ${user.name}`}
          size="lg"
          ring="seen"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-zinc-900">
          {user.username}
        </p>

        <p className="truncate text-xs text-zinc-500">
          {isLoggedUser ? `${user.name} · ${savedCount} salvos` : subtitle}
        </p>
      </div>

      <button
        type="button"
        className={`shrink-0 text-xs font-semibold ${
          isLoggedUser ? "text-blue-500" : "text-blue-500"
        }`}
      >
        {isLoggedUser ? "Trocar" : "Seguir"}
      </button>
    </div>
  );
}
