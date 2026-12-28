import { useState, useEffect } from "react";
import type { User } from "./types/user";
import Header from "./components/Header";
import UserGrid from "./components/UserGrid";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://gorest.co.in/public/v2/users", {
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
      <Header />
      <UserGrid users={users} />
    </div>
  );
}
