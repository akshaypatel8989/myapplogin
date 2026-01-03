"use client";

import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [user, setUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data.token) {
      const profileRes = await fetch("/api/profile", {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      const profile = await profileRes.json();
      setUser(profile);
    } else {
      alert(data.message);
    }
  };

  return (
    <>
    
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
      
      {!user && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>
          <input  className="w-full px-4 py-2 border rounded-lg" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input  className="w-full px-4 py-2 border rounded-lg" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button  className="w-full bg-blue-600 text-white py-2 rounded-lg" type="submit">Login</button>
        </form>
      )}

      {user && (
        <div>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login Succesful
        </h2>
          <h2 className="w-full px-4 py-2 border rounded-lg" >Welcome {user.name}</h2>
          <p className="w-full px-4 py-2 border rounded-lg">Email: {user.email}</p>
          <p className="w-full px-4 py-2 border rounded-lg">Age: {user.age}</p>
          <p className="w-full px-4 py-2 border rounded-lg">Subject: {user.subject}</p>
        </div>
      )}
      </div>
      </div>
    
    
    </>
  );
}
