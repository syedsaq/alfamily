"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch("/api/protected", { method: "GET" })
      .then((res) => res.json())
      .then((data) => setUser(data.user));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">
          Welcome to Alfamily, {user.name}!
        </h1>
        <p className="text-gray-600 mb-2">Role: {user.role}</p>
        {user.role === "Rider" ? (
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Request a Ride
          </button>
        ) : (
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
            Offer a Ride
          </button>
        )}
      </div>
    </div>
  );
}
