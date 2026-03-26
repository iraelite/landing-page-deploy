// src/App.jsx
import { useState } from "react";

const features = [
  {
    icon: "⚡",
    title: "Fast setup",
    desc: "Up and running in minutes, not days.",
  },
  {
    icon: "🔒",
    title: "Secure by default",
    desc: "SSL, HTTPS, and privacy baked in.",
  },
  {
    icon: "📈",
    title: "Built to scale",
    desc: "Handles traffic spikes effortlessly.",
  },
];

const plans = [
  { name: "Free", price: "$0", note: "Perfect to start", popular: false },
  { name: "Pro", price: "$9", note: "Per month", popular: true },
];

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white border-b border-gray-200">
        <span className="font-semibold text-lg text-indigo-600">MyProduct</span>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#features" className="hover:text-indigo-600">
            Features
          </a>
          <a href="#pricing" className="hover:text-indigo-600">
            Pricing
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-indigo-900 text-white text-center px-6 py-24">
        <span className="inline-block bg-indigo-700 text-indigo-200 text-xs px-4 py-1 rounded-full mb-4">
          New in 2025
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Launch your idea
          <br />
          faster than ever
        </h1>
        <p className="text-indigo-300 text-lg mb-8 max-w-xl mx-auto">
          The simplest tool to go from idea to live product. No code, no hassle,
          no excuses.
        </p>

        {/* Email CTA */}
        {submitted ? (
          <p className="text-green-400 font-medium text-lg">
            You're on the list! We'll be in touch.
          </p>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 rounded-lg text-gray-800 w-72 outline-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Get started free
            </button>
          </div>
        )}
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">
          Everything you need
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <h2 className="text-2xl font-bold text-center mb-12">
          Simple, transparent pricing
        </h2>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 w-64 border ${
                plan.popular
                  ? "border-indigo-500 border-2 shadow-lg"
                  : "border-gray-200"
              } bg-white relative`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-6 bg-indigo-500 text-white text-xs px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="font-semibold text-lg mb-1">{plan.name}</h3>
              <p className="text-4xl font-bold mb-1">{plan.price}</p>
              <p className="text-gray-400 text-sm mb-6">{plan.note}</p>
              <button className="w-full py-2 rounded-lg border border-indigo-500 text-indigo-600 hover:bg-indigo-50 font-medium transition">
                Choose plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        © 2025 MyProduct. All rights reserved.
      </footer>
    </div>
  );
}
