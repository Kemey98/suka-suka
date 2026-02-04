"use client";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function ViewUser() {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editedUser, setEditedUser] = useState<Partial<User>>({});
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  const startEditing = (user: User) => {
    setSelectedUser(user);
    setEditedUser({ name: user.name, email: user.email });
    setIsModalOpen(true);
  };

  const saveUser = async () => {
    if (!selectedUser) return;
    try {
      await fetch(`/api/users/${selectedUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedUser),
      });

      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id ? ({ ...u, ...editedUser } as User) : u
        )
      );
      setIsModalOpen(false);
      setSelectedUser(null);
      setEditedUser({});
    } catch (err) {
      console.error("Failed to save user", err);
    }
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newUsers = [...users];
    [newUsers[index - 1], newUsers[index]] = [
      newUsers[index],
      newUsers[index - 1],
    ];
    setUsers(newUsers);
  };

  const moveDown = (index: number) => {
    if (index === users.length - 1) return;
    const newUsers = [...users];
    [newUsers[index], newUsers[index + 1]] = [
      newUsers[index + 1],
      newUsers[index],
    ];
    setUsers(newUsers);
  };

  return (
    <div className="bg-white p-6">
      <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl text-black text-center">
        USER LIST
      </h1>

      {users.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <div className="min-h-screen">
          <div className="w-[50%] mx-auto relative overflow-x-auto rounded-lg shadow">
            <table className="w-full mx-auto text-sm text-center text-gray-300 rounded-lg">
              <thead className="text-xs uppercase bg-gray-900 text-gray-200">
                <tr>
                  <th className="w-[40px] px-2 py-3">No.</th>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="w-[80px] px-2 py-3">Reorder</th>
                  <th className="w-[80px] px-2 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700"
                  >
                    <td className="w-4 p-4">{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <button
                        disabled={index === 0}
                        onClick={() => moveUp(index)}
                        className="px-1"
                      >
                        ↑
                      </button>
                      <button
                        disabled={index === users.length - 1}
                        onClick={() => moveDown(index)}
                        className="px-1"
                      >
                        ↓
                      </button>
                    </td>
                    <td>
                      <button
                        className="font-medium text-blue-400 hover:underline"
                        onClick={() => startEditing(user)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Popup Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <input
              type="text"
              value={editedUser.name || ""}
              onChange={(e) =>
                setEditedUser({ ...editedUser, name: e.target.value })
              }
              className="w-full mb-3 border p-2 rounded"
              placeholder="Name"
            />
            <input
              type="email"
              value={editedUser.email || ""}
              onChange={(e) =>
                setEditedUser({ ...editedUser, email: e.target.value })
              }
              className="w-full mb-3 border p-2 rounded"
              placeholder="Email"
            />
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={saveUser}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
