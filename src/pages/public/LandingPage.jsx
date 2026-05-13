import busImage from "../../assets/images/bus.jpg";
import logo from "../../assets/images/logo.jpg";
import { useState } from "react";

import TravioSignupModal from "./RegisterPage";
import TravioLoginPage from "./LoginPage";

export default function LandingPage() {

  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setLogin] = useState(false);

  return (
    <div className="bg-white text-black overflow-x-hidden relative">

      <>
        {/* ───── NAVBAR ───── */}
        <header className="fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-8 py-5 shadow-sm bg-white">

          {/* LEFT LOGO SECTION */}
          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="Travio Logo"
              className="w-14 h-14 object-contain"
            />

            <div className="flex flex-col leading-none">

              <h1 className="text-3xl font-black text-[#c95f24] tracking-wide">
                TRAVIO
              </h1>

              <p className="text-[11px] text-black-900 mt-1 tracking-wide">
                Where Every Journey Begins
              </p>

            </div>

          </div>

          {/* NAV LINKS */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            <a href="#" className="text-orange-500">Home</a>
            <a href="#">Bus Tickets</a>
            <a href="#">Offers</a>
            <a href="#">Track Bus</a>
            <a href="#">Help</a>
            <a href="#">About Us</a>
          </nav>

          {/* BUTTONS */}
          <div className="flex gap-3">

            {/* LOGIN */}
            <button
              className="px-4 py-2 border rounded-lg"
              onClick={() => setLogin(true)}
            >
              Log In
            </button>

            {/* SIGNUP */}
            <button
              className="px-4 py-2 bg-orange-500 text-white rounded-lg"
              onClick={() => setShowRegister(true)}
            >
              Sign Up
            </button>

          </div>

        </header>

        {/* ───── HERO SECTION ───── */}
        <section
          className="relative min-h-screen bg-cover bg-center"
          style={{ backgroundImage: `url(${busImage})` }}
        >

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10 grid md:grid-cols-2 items-center px-8 py-16 gap-10 min-h-screen">

            <div>
              <h2 className="text-5xl font-extrabold leading-tight text-white">
                Travel Smarter. <br />
                Travel Better.
              </h2>

              <p className="mt-4 text-gray-200">
                Book bus tickets across India with ease. Safe, comfortable and on-time journeys.
              </p>

              <div className="flex gap-6 mt-6 text-sm text-gray-200 flex-wrap">
                <span>✔ 5000+ Routes</span>
                <span>✔ Live Tracking</span>
                <span>✔ Easy Booking</span>
                <span>✔ 24/7 Support</span>
              </div>

              <div className="mt-8 bg-white/90 backdrop-blur-md shadow-lg p-4 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-3">
                <input placeholder="From" className="p-3 border rounded-lg" />
                <input placeholder="To" className="p-3 border rounded-lg" />
                <input type="date" className="p-3 border rounded-lg" />

                <button className="bg-orange-500 text-white rounded-lg font-semibold">
                  Search Buses
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* ───── FEATURES ───── */}
        <section className="px-8 py-16 bg-gray-50">
          <h2 className="text-2xl font-bold text-center mb-10">
            Why Choose Travio?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Safe & Reliable", desc: "Your safety is our priority" },
              { title: "Easy Booking", desc: "Book tickets in few clicks" },
              { title: "Live Tracking", desc: "Track bus in real time" },
              { title: "24/7 Support", desc: "We are always here for you" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow text-center">
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ───── ROUTES ───── */}
        <section className="px-8 py-16">
          <h2 className="text-2xl font-bold mb-8">Popular Routes</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              ["Delhi → Manali", "₹699"],
              ["Mumbai → Pune", "₹299"],
              ["Bangalore → Mysore", "₹399"],
              ["Hyderabad → Vijayawada", "₹499"],
            ].map((r, i) => (
              <div key={i} className="p-4 border rounded-xl shadow-sm">
                <div className="h-24 bg-gray-200 rounded-lg mb-3"></div>

                <h3 className="font-semibold">{r[0]}</h3>

                <p className="text-orange-600 font-bold mt-1">
                  Starting from {r[1]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ───── OFFER BANNER ───── */}
        <section className="px-8 py-16 bg-orange-50 flex flex-col md:flex-row items-center justify-between gap-10">

          <div>
            <h2 className="text-3xl font-bold">
              Save More on Every Journey
            </h2>

            <p className="text-gray-600 mt-2">
              Grab exciting offers and discounts
            </p>

            <button className="mt-4 px-6 py-3 bg-orange-500 text-white rounded-lg">
              Explore Offers
            </button>
          </div>

          <div className="w-64 h-40 bg-orange-200 rounded-xl"></div>

        </section>

        {/* ───── TESTIMONIALS ───── */}
        <section className="px-8 py-16">

          <h2 className="text-2xl font-bold text-center mb-10">
            What Customers Say
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              "Amazing service and smooth booking!",
              "Live tracking feature is very helpful",
              "Best bus booking platform ever"
            ].map((t, i) => (
              <div key={i} className="p-6 border rounded-xl shadow-sm">
                <p className="text-gray-600">"{t}"</p>
                <h4 className="mt-4 font-bold">User {i + 1}</h4>
              </div>
            ))}

          </div>

        </section>

        {/* ───── FOOTER ───── */}
        <footer className="bg-black text-white px-8 py-12 mt-16">

          <div className="grid md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">

            <div>
              <h2 className="text-2xl font-black text-orange-500">
                TRAVIO
              </h2>

              <p className="text-gray-400 mt-3 text-sm">
                India’s trusted bus booking platform for safe, fast and affordable travel.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Company</h3>

              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Press</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Support</h3>

              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Cancellation</li>
                <li>Safety</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Legal</h3>

              <ul className="space-y-2 text-sm text-gray-400 mb-4">
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Refund Policy</li>
              </ul>

              <div className="flex gap-4 text-gray-400 text-sm">
                <span>FB</span>
                <span>IG</span>
                <span>TW</span>
                <span>YT</span>
              </div>
            </div>

          </div>

          <div className="text-center text-xs text-gray-500 mt-6">
            © 2026 TRAVIO. All rights reserved. Built with ❤️ for travelers.
          </div>

        </footer>
      </>

      {/* ───── REGISTER MODAL POPUP ───── */}
      {showRegister && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50">
          <TravioSignupModal
            open={showRegister}
            onClose={() => setShowRegister(false)}
          />
        </div>
      )}

      {/* ───── LOGIN MODAL POPUP ───── */}
      {showLogin && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50">
          <TravioLoginPage
            open={showLogin}
            onClose={() => setLogin(false)}
          />
        </div>
      )}

    </div>
  );
}