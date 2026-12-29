import UserForm from "./components/UserForm";
import { useState, useEffect } from "react";
import type { User } from "./types/user";
import Header from "./components/Header";
import UserGrid from "./components/UserGrid";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://gorest.in/public/v2/users", {
      signal: controller.signal,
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h2 className="text-2xl font-bold text-green-950 mb-4">Add User</h2>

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
