import UserItem from "./UserItem";

export default function UsersList({ users, type, savedCount }) {
  const displayedUsers = users.filter((user) => user.type === type);

  return (
    <div className={type === "logged" ? "" : "flex flex-col gap-4"}>
      {displayedUsers.map((user) => (
        <UserItem key={user.id} user={user} savedCount={savedCount} />
      ))}
    </div>
  );
}
