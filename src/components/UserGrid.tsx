import type { User } from "../types/user";
import UserCard from "./UserCard";

interface UserGridProps {
  users: User[];
  onUpdated: (user: User) => void;
  onDeleted: (id: number) => void;
}

export default function UserGrid({
  users,
  onUpdated,
  onDeleted,
}: UserGridProps) {
  return (
    <div className="users-container">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
        />
      ))}
    </div>
  );
}
