import type { User } from "../types/user";
import UserCard from "./UserCard";

interface UserGridProps {
  users: User[];
}

export default function UserGrid({ users }: UserGridProps) {
  return (
    <div className="users-container">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}