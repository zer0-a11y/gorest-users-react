import { useState } from "react";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className={`user-card ${user.status}`}
        onClick={() => setIsOpen(true)}
      >
        {user.name}
      </button>

      {isOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>{user.name}</h2>
            <p>ID: {user.id}</p>
            <p>Email: {user.email}</p>
            <p>Gender: {user.gender}</p>
            <p>Status: {user.status}</p>

            <button onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}