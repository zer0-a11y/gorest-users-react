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
        className={`p-5 rounded-xl shadow-md font-semibold cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
          user.status === "active"
            ? "bg-green-800 text-white hover:bg-green-900"
            : "bg-gray-300 text-gray-800 hover:bg-gray-400"
        }`}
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

            <button onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
