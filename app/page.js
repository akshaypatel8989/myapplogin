

import Link from "next/link";

export default function HomePage() {
   const services = [
    {
      title: "Organic Farming",
      description:
        "Chemical-free farming methods for healthy and sustainable crops.",
      icon: "🌱",
    },
    {
      title: "Modern Equipment",
      description:
        "Advanced machinery to improve productivity and reduce effort.",
      icon: "🚜",
    },
    {
      title: "Irrigation Systems",
      description:
        "Smart water management solutions for better crop growth.",
      icon: "💧",
    },
    {
      title: "Crop Management",
      description:
        "Complete crop planning, monitoring, and yield optimization.",
      icon: "🌾",
    },
    {
      title: "Dairy Farming",
      description:
        "Modern dairy solutions with proper animal care and nutrition.",
      icon: "🐄",
    },
    {
      title: "Soil Testing",
      description:
        "Scientific soil analysis for better farming decisions.",
      icon: "📊",
    },
  ];
  return (
    <div>
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-3xl text-center bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to My App
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          This is a simple authentication system built using Next.js, MongoDB,
          and Tailwind CSS. You can register a new account or login if you
          already have one.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Register
          </Link>

          <Link
            href="/login"
            className="bg-gray-800 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-900 transition"
          >
            Login
          </Link>
        </div>
      </div>
      
    </main>
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Our Farming Services
          </h1>
          <p className="text-gray-600">
            Modern solutions to empower farmers and grow better crops
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
    </div>
  );
}
