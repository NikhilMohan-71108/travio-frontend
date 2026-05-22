import { useState } from "react";
import busImage from "../../assets/images/bus.jpg";
import logo from "../../assets/images/logo.jpg";

import TravioSignupModal from "./RegisterPage";
import TravioLoginPage from "./LoginPage";

export default function LandingPage() {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setLogin] = useState(false);

  // High-res imagery mappings for the popular routes cards array
  const routeImages = [
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400&auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&auto=format&fit=crop&q=80", 
  ];

  // Offers Data Matrix
  const specialOffers = [
    { title: "First Ride Deal", desc: "Get flat 20% off on your very first booking.", code: "TRAVIONEW", bg: "from-blue-50 to-indigo-50 border-blue-100 text-blue-600" },
    { title: "Weekend Getaway", desc: "Save up to ₹150 on inter-state travel routes.", code: "WEEKEND150", bg: "from-emerald-50 to-teal-50 border-emerald-100 text-emerald-600" },
    { title: "Festival Bonanza", desc: "Flat 15% cashback credited to your Travio wallet.", code: "FESTIVE15", bg: "from-amber-50 to-orange-50 border-amber-100 text-amber-600" }
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen overflow-x-hidden relative selection:bg-orange-100">

      {/* ───── FIXED GLOBAL HEADER NAVBAR ───── */}
      <header className="fixed top-0 left-0 w-full z-[9999] flex justify-between items-center px-8 py-4 shadow-sm bg-white/95 backdrop-blur-md border-b border-slate-100">
        
        {/* BRAND LOGO CORNER PROFILE */}
        <div className="flex items-center gap-3">
          {logo ? (
            <img src={logo} alt="Travio Logo" className="w-12 h-12 object-contain rounded-xl" />
          ) : (
            <div className="w-12 h-12 bg-[#c95f24] text-white flex items-center justify-center font-black text-xl rounded-xl">T</div>
          )}

          <div className="flex flex-col leading-none">
            <h1 className="text-2xl font-black text-[#c95f24] tracking-wide">TRAVIO</h1>
            <p className="text-[10px] text-slate-500 font-bold mt-1 tracking-wide">Where Every Journey Begins</p>
          </div>
        </div>

        {/* CENTER PLATFORM NAV NAVIGATION PATHS */}
        <nav className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
          <a href="#" className="text-orange-500 transition-colors">Home</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Bus Tickets</a>
          <a href="#offers" className="hover:text-orange-500 transition-colors">Offers</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Track Bus</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Help</a>
          <a href="#" className="hover:text-orange-500 transition-colors">About Us</a>
        </nav>

        {/* AUTH ACTION CONTROL STACK BUTTONS */}
        <div className="flex gap-3">
          <button
            className="px-5 py-2.5 border border-slate-200 hover:border-slate-800 rounded-xl text-sm font-bold transition-all"
            onClick={() => setLogin(true)}
          >
            Log In
          </button>
          <button
            className="px-5 py-2.5 bg-[#c95f24] hover:bg-orange-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-orange-700/10"
            onClick={() => setShowRegister(true)}
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* ───── IMMERSIVE BACKGROUND HERO SECTION ───── */}
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center pt-20"
        style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.35)), url(${busImage})` }}
      >
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 py-16">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-black leading-tight text-white tracking-tight">
              Travel Smarter. <br />
              Travel Better.
            </h2>

            <p className="mt-4 text-base font-medium text-slate-200 max-w-lg leading-relaxed">
              Book bus tickets across India with ease. Enjoy safe, premium, comfortable, and always on-time journeys.
            </p>

            <div className="flex gap-4 mt-6 text-xs font-bold text-gray-100 flex-wrap uppercase tracking-wider">
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5">✔ 5000+ Routes</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5">✔ Live Tracking</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5">✔ Easy Booking</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5">✔ 24/7 Support</span>
            </div>

            {/* INTEGRATED ROUTE MATRICES BAR MATRIX CARD */}
            <div className="mt-10 bg-white p-4 rounded-2xl shadow-2xl shadow-black/30 grid grid-cols-1 md:grid-cols-4 gap-3 border border-slate-100 max-w-4xl">
              <div className="flex flex-col px-4 py-1.5 bg-slate-50 rounded-xl border border-transparent focus-within:border-orange-300 transition-all">
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">From</span>
                <input placeholder="Departure City" className="bg-transparent border-none p-0 text-sm font-bold text-slate-800 placeholder:text-slate-300 focus:ring-0 outline-none mt-0.5" />
              </div>
              <div className="flex flex-col px-4 py-1.5 bg-slate-50 rounded-xl border border-transparent focus-within:border-orange-300 transition-all">
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">To</span>
                <input placeholder="Destination City" className="bg-transparent border-none p-0 text-sm font-bold text-slate-800 placeholder:text-slate-300 focus:ring-0 outline-none mt-0.5" />
              </div>
              <div className="flex flex-col px-4 py-1.5 bg-slate-50 rounded-xl border border-transparent focus-within:border-orange-300 transition-all">
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Date</span>
                <input type="date" className="bg-transparent border-none p-0 text-sm font-bold text-slate-800 focus:ring-0 outline-none mt-0.5 cursor-pointer text-slate-700" />
              </div>
              <button className="bg-[#c95f24] hover:bg-orange-700 text-white rounded-xl font-black text-sm tracking-wide transition-colors h-full py-3.5 shadow-md shadow-orange-700/15">
                Search Buses
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FEATURES VALUE PROPOSITIONS ───── */}
      <section className="px-8 py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-black text-center text-slate-900 tracking-tight mb-2">Why Choose Travio?</h2>
          <p className="text-center text-slate-400 font-semibold text-sm mb-12">We provide the most streamlined transit ecosystem across the country</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Safe & Reliable", desc: "Your safety is our top corporate priority always.", style: "border-blue-100 hover:border-blue-400" },
              { title: "Easy Booking", desc: "Reserve premium seats instantly in just a few clicks.", style: "border-emerald-100 hover:border-emerald-400" },
              { title: "Live Tracking", desc: "Monitor transit parameters dynamically in real time.", style: "border-amber-100 hover:border-amber-400" },
              { title: "24/7 Support", desc: "Dedicated ground support agents ready to help anytime.", style: "border-rose-100 hover:border-rose-400" },
            ].map((item, i) => (
              <div key={i} className={`bg-white p-6 rounded-2xl border transition-all duration-300 shadow-sm cursor-default ${item.style}`}>
                <div className="w-10 h-10 bg-orange-50 text-[#c95f24] flex items-center justify-center font-black rounded-xl mb-4 text-sm">0{i+1}</div>
                <h3 className="font-extrabold text-slate-800 text-base">{item.title}</h3>
                <p className="text-xs font-semibold text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── POPULAR DESTINATION ROUTES HUB ───── */}
      <section className="px-8 py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-8">Popular Routes</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["Delhi → Manali", "₹699"],
              ["Mumbai → Pune", "₹299"],
              ["Bangalore → Mysore", "₹399"],
              ["Hyderabad → Vijayawada", "₹499"],
            ].map((r, i) => (
              <div key={i} className="group border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 bg-white cursor-pointer">
                <div className="h-40 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${routeImages[i]})` }} />
                <div className="p-4 bg-white relative z-10">
                  <h3 className="font-extrabold text-slate-800 text-sm group-hover:text-[#c95f24] transition-colors">{r[0]}</h3>
                  <p className="text-[#c95f24] font-black text-xs mt-1">Starting from {r[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── NEW ADDITION: DYNAMIC OFFERS CARDS MATRIX ───── */}
      <section id="offers" className="px-8 py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Exclusive Offers</h2>
              <p className="text-slate-400 font-semibold text-sm mt-1">Apply these promo codes to unlock immediate travel discounts</p>
            </div>
            <button className="text-xs font-black text-[#c95f24] hover:underline uppercase tracking-wider">View All Offers</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialOffers.map((offer, idx) => (
              <div key={idx} className={`bg-gradient-to-br ${offer.bg} border p-6 rounded-2xl shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-all duration-300`}>
                <div>
                  <h3 className="text-lg font-black text-slate-900">{offer.title}</h3>
                  <p className="text-xs font-semibold text-slate-500 mt-2 leading-relaxed">{offer.desc}</p>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-900/5">
                  <span className="text-[10px] uppercase font-black text-slate-400">Use Code:</span>
                  <span className="bg-white border border-dashed border-slate-300 px-3 py-1 rounded-lg text-xs font-black tracking-wider text-slate-800 shadow-sm">{offer.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CAMPAIGN PROMOTION BANNER STRIP ───── */}
      <section className="max-w-[1340px] mx-auto my-12 bg-gradient-to-br from-orange-50 to-orange-100/60 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 border border-orange-100/50 shadow-sm">
        <div className="max-w-xl">
          <span className="text-[10px] uppercase font-black text-[#c95f24] tracking-widest bg-orange-100 px-3 py-1 rounded-full">Season Deals</span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mt-4">Save More on Every Journey</h2>
          <p className="text-sm font-semibold text-slate-500 mt-2 leading-relaxed">
            Grab exciting discounts, instant cashback benefits, and loyalty reward bonuses on verified seat bookings today.
          </p>
          <button className="mt-6 px-6 py-3 bg-[#c95f24] hover:bg-orange-700 text-white font-black text-sm rounded-xl transition-all shadow-md shadow-orange-700/10">
            Explore Offers
          </button>
        </div>
        <div 
          className="w-full md:w-80 h-48 bg-cover bg-center rounded-3xl shadow-xl shadow-orange-900/10 border border-white shrink-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=80')` }}
        />
      </section>

      {/* ───── USER TESTIMONIAL FEEDBACK REVIEWS ───── */}
      <section className="px-8 py-20 bg-slate-50/50">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-black text-center text-slate-900 tracking-tight mb-12">What Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Amazing customer service and exceptionally smooth booking patterns!",
              "The interface updates and live vehicle tracking options are incredibly precise.",
              "Hands down the single most reliable bus ticketing hub across the web engine ecosystem."
            ].map((t, i) => (
              <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition">
                <p className="text-sm font-semibold text-slate-500 italic leading-relaxed">"{t}"</p>
                <div className="flex items-center space-x-3 mt-6">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs uppercase">U{i+1}</div>
                  <h4 className="font-extrabold text-slate-800 text-xs tracking-wide">Passenger Client {i + 1}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SYSTEM COMPACT FOOTHOLD FOOTER ───── */}
      <footer className="bg-slate-950 text-white px-8 pt-16 pb-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-slate-800 pb-12">
            <div className="col-span-2 md:col-span-1">
              <h2 className="text-2xl font-black text-[#c95f24] tracking-wide">TRAVIO</h2>
              <p className="text-slate-400 mt-4 text-xs font-semibold leading-relaxed">
                India’s premium certified passenger transit booking marketplace hub. Safe, fast and affordable.
              </p>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Company</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400">
                <li className="hover:text-white cursor-pointer transition">About Us</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
                <li className="hover:text-white cursor-pointer transition">Blog</li>
                <li className="hover:text-white cursor-pointer transition">Press</li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Support</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400">
                <li className="hover:text-white cursor-pointer transition">Help Center</li>
                <li className="hover:text-white cursor-pointer transition">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition">Cancellation</li>
                <li className="hover:text-white cursor-pointer transition">Safety</li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Legal</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400 mb-5">
                <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition">Terms & Conditions</li>
                <li className="hover:text-white cursor-pointer transition">Refund Policy</li>
              </ul>
              <div className="flex gap-4 text-slate-500 font-bold text-xs">
                <span className="hover:text-white cursor-pointer">FB</span>
                <span className="hover:text-white cursor-pointer">IG</span>
                <span className="hover:text-white cursor-pointer">TW</span>
                <span className="hover:text-white cursor-pointer">YT</span>
              </div>
            </div>
          </div>
          <div className="text-center text-[11px] font-bold text-slate-600 mt-8">
            © 2026 TRAVIO. All rights reserved. Built with pride for commuters.
          </div>
        </div>
      </footer>

      {/* ───── REGISTER OVERLAY MODAL DISPLAY WINDOW ───── */}
      {showRegister && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <TravioSignupModal open={showRegister} onClose={() => setShowRegister(false)} />
        </div>
      )}

      {/* ───── LOGIN OVERLAY MODAL DISPLAY WINDOW ───── */}
      {showLogin && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <TravioLoginPage open={showLogin} onClose={() => setLogin(false)} />
        </div>
      )}

    </div>
  );
}