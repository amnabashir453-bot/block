"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-blue-700">
          SecureBank
        </h1>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-blue-100 via-white to-gray-100">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Welcome to <span className="text-blue-700">SecureBank</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Your trusted online banking partner. Manage your accounts, transfer
            funds, and secure your future with ease and confidence.
          </p>
          <button className="px-8 py-3 bg-blue-700 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-blue-600 transition">
            Get Started
          </button>
        </div>

        {/* Image Option */}
        <div className="mt-10 md:mt-0">
          <img
            src="/bank-home.jpg"
            alt="Online Banking"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="flex justify-end items-center px-10 py-6 bg-gray-900 text-gray-300 gap-6">
        <a href="/" className="hover:text-white">Home</a>
        <a href="/contact" className="hover:text-white">Contact</a>
      </footer>
    </main>
  );
}
