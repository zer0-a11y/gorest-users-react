import { useState, useEffect } from "react";
import type { User } from "./types/user";
import Header from "./components/Header";
import UserGrid from "./components/UserGrid";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://gorest.co.in/public/v2/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <Header />
      <UserGrid users={users} />
    </div>
  );
}
