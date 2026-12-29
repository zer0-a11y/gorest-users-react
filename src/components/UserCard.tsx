import { deleteUser } from "../api/users";
import UserForm from "./UserForm";
import { useState } from "react";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  onUpdated: (user: User) => void;
  onDeleted: (id: number) => void;
}

export default function UserCard({
  user,
  onUpdated,
  onDeleted,
}: UserCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmed) return;

    try {
      await deleteUser(user.id);
      setIsOpen(false);
      onDeleted(user.id);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : String(error));
    }
  };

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
        <div className="modal" onClick={() => setIsOpen(false)}>
          <div
            className="modal-content relative"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="modal-close"
              aria-label="Close"
            >
              &times;
            </button>
            {isEditing ? (
              <>
                <h2>Edit User</h2>

                <UserForm
                  user={user}
                  onCreated={onUpdated}
                  onClose={() => setIsEditing(false)}
                />
              </>
            ) : (
              <>
                <h2>{user.name}</h2>
                <p>ID: {user.id}</p>
                <p>Email: {user.email}</p>
                <p>Gender: {user.gender}</p>
                <p>Status: {user.status}</p>

                <div className="flex justify-center gap-2 mt-4">
                  <button onClick={() => setIsEditing(true)}>Edit</button>
                  <button
                    onClick={handleDelete}
                    className="delete-button text_white rounded-1g px-4 py-2"
                  >
                    Delete
                  </button>

                  <button onClick={() => setIsOpen(false)}>Close</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
