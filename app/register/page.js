// "use client";

// import { useState } from "react";

// export default function Register() {
//   const [form, setForm] = useState({ name: "", email: "", age: "", subject: "", password: "" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const res = await fetch("/api/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//     const data = await res.json();
//     alert(data.message);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
//       <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
//       <input placeholder="Age" type="number" onChange={(e) => setForm({ ...form, age: e.target.value })} />
//       <input placeholder="Subject" onChange={(e) => setForm({ ...form, subject: e.target.value })} />
//       <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
//       <button type="submit">Register</button>
//     </form>
//   );
// }

"use client";

import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    subject: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age), // ✅ convert to number
        }),
      });

      const data = await res.json();
      alert(data.message);
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div  className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
         <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account
        </h2>
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        value={form.name}
        placeholder="Name"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <input
        name="email"
        value={form.email}
        placeholder="Email"
         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <input
        name="age"
        type="number"
        value={form.age}
        placeholder="Age"
         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <input
        name="subject"
        value={form.subject}
        placeholder="Subject"
         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        value={form.password}
        placeholder="Password"
         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}   className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
    </div>
    </div>
  );
}
