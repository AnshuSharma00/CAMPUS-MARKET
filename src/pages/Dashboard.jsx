import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/auth"; // Redirect to login if no token
    } else {
      // In real app, decode or fetch user info using token
      setUserEmail("Logged in as: user@example.com");
    }
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
      <h1 className="text-4xl font-bold mb-4">🎉 Welcome to Your Dashboard</h1>
      <p className="text-lg">{userEmail}</p>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/auth";
        }}
        className="mt-6 px-6 py-2 bg-red-500 hover:bg-red-600 rounded-lg shadow-lg transition duration-300"
      >
        Logout
      </button>
    </div>
  );
}
