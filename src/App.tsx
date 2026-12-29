import UserForm from "./components/UserForm";
import { useState, useEffect } from "react";
import type { User } from "./types/user";
import Header from "./components/Header";
import UserGrid from "./components/UserGrid";

export default function App() {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("users") !== null) return;

    const controller = new AbortController();

    fetch("https://gorest.in/public/v2/users", {
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${
          import.meta.env.VITE_API_TOKEN || "test-token-123"
        }`,
      },
    })
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (users.length > 0 || localStorage.getItem("users") !== null) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  return (
    <div>
      <Header onAddUser={() => setIsFormOpen(true)} />

      <UserGrid
        users={users}
        onUpdated={(updatedUser) =>
          setUsers((previousUsers) =>
            previousUsers.map((user) =>
              user.id === updatedUser.id ? updatedUser : user,
            ),
          )
        }
        onDeleted={(id) =>
          setUsers((previousUsers) =>
            previousUsers.filter((user) => user.id !== id),
          )
        }
      />

      {isFormOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="relative bg-white p-6 rounded-xl w-full max-w-md"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="absolute top-2 right-4 text-2xl text-gray-500 hover:text-black cursor-pointer"
              aria-label="Close"
            >
              ×
            </button>

            <UserForm
              onClose={() => setIsFormOpen(false)}
              onCreated={(newUser) =>
                setUsers((previousUsers) => [newUser, ...previousUsers])
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
