"use client";

export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-blue-700">
          SecureBank
        </h1>
      </header>

      {/* Contact Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-white via-blue-50 to-gray-100">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-gray-900">
            Contact <span className="text-blue-700">Us</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Have questions or need assistance? Our customer support team is
            available 24/7 to help you with your banking needs.
          </p>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>📧 support@securebank.com</li>
            <li>📞 +92 300 1234567</li>
            <li>📍 Karachi, Pakistan</li>
          </ul>
        </div>

        {/* Image Option */}
        <div className="mt-10 md:mt-0">
          <img
            src="/bank-contact.jpg"
            alt="Contact Banking"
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
