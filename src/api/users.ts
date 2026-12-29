const API_URL = "https://gorest.in/public/v2/users";
const TOKEN = import.meta.env.VITE_API_TOKEN || "test-token-123";
export type UserData = {
  name: string;
  email: string;
  gender: "male" | "female";
  status: "active" | "inactive";
};

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

// Create user
export async function createUser(data: UserData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to create user: ${response.status}`);
  }

  return response.json();
}

// Edit user
export async function updateUser(id: number, data: UserData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to update user: ${response.status}`);
  }

  return response.json();
}

// Delete user
export async function deleteUser(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to delete user: ${response.status}`);
  }
}
