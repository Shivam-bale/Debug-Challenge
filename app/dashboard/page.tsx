"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
};

export default function DashboardPage() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  const currentTime = Date.now();

  if (count < 5) {
    setCount(count + 1);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await res.json();

    setUsers(data);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Polling...");
    }, 1000);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Count:", count);
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredUsers(filtered);
  }, [search]); 

   return (
    <div className="p-10">
      <h1 className="mb-5 text-3xl font-bold">
        Dashboard
      </h1>

      <p className="mb-4">
        Current Timestamp: {currentTime}
      </p>

      <p className="mb-4">Counter: {count}</p>

      <input
        type="text"
        placeholder="Search users..."
        className="mb-5 border p-2"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="rounded border p-3"
          >
            {user.name}
          </div>
        ))}
      </div>
    </div>
  );
}