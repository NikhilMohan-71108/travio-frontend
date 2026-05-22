import { useState, useEffect } from "react";
import { 
  Home as HomeIcon, 
  Search, 
  Calendar, 
  User, 
  Wallet, 
  Percent, 
  HelpCircle, 
  LogOut, 
  ArrowLeftRight, 
  MapPin, 
  ChevronRight,
  Bell,
  Headphones,
  ShieldCheck,
  RefreshCw,
  ThumbsUp,
  Clock as ClockIcon,
  Ticket as TicketIcon,
  Tag as TagIcon
} from "lucide-react";

export default function UserDashboard() {
  const [userName, setUserName] = useState("Arjun");
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [searchData, setSearchData] = useState({ from: "", to: "", date: "" });
  const [activeTab, setActiveTab] = useState("Home");

  const menuItems = [
    { name: "Home", icon: HomeIcon },
    { name: "Search Buses", icon: Search },
    { name: "My Bookings", icon: Calendar },
    { name: "My Profile", icon: User },
    { name: "My Wallet", icon: Wallet },
    { name: "Offers", icon: Percent },
    { name: "Help & Support", icon: HelpCircle },
  ];

  const popularRoutes = [
    { from: "Bangalore", to: "Chennai", price: "₹499", image: "https://images.unsplash.com/photo-1600100397608-f010e4dafa7f?w=150&auto=format&fit=crop&q=60" },
    { from: "Hyderabad", to: "Vijayawada", price: "₹399", image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=150&auto=format&fit=crop&q=60" },
    { from: "Coimbatore", to: "Kochi", price: "₹449", image: "https://images.unsplash.com/photo-1595815771614-cdf9a652a6b3?w=150&auto=format&fit=crop&q=60" },
    { from: "Delhi", to: "Jaipur", price: "₹299", image: "https://images.unsplash.com/photo-1477584322813-433e8931f3e6?w=150&auto=format&fit=crop&q=60" },
  ];

  const userBookings = [
    { from: "Bangalore", to: "Chennai", date: "20 May 2026", time: "08:00 AM", status: "Confirmed" },
    { from: "Hyderabad", to: "Vijayawada", date: "25 May 2026", time: "07:30 AM", status: "Pending" },
    { from: "Coimbatore", to: "Kochi", date: "10 Jun 2026", time: "09:45 PM", status: "Cancelled" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] flex flex-col font-sans antialiased selection:bg-orange-100">
      
      {/* ───── 1. LANDING PAGE GLOBAL HEADER NAVBAR ───── */}
      <header className="fixed top-0 left-0 w-full h-20 z-50 flex justify-between items-center px-8 shadow-sm bg-white/95 backdrop-blur-md border-b border-slate-100">
        {/* Brand Branding Corner */}
        <div className="flex items-center space-x-3">
          <div className="bg-[#c95f24] p-2 rounded-xl text-white shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M4 18a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a2 2 0 0 1-2 2h-1v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1H4zm3-11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM6 14h12v-3H6v3z"/>
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-black tracking-wider text-[#c95f24]">TRAVIO</span>
            <span className="text-[9px] text-slate-400 font-bold tracking-wide mt-0.5">Where Every Journey Begins</span>
          </div>
        </div>

        {/* Center Platform Links Row */}
        <nav className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
          <a href="#" className="text-orange-500 transition-colors">Home</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Bus Tickets</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Offers</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Track Bus</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Help</a>
          <a href="#" className="hover:text-orange-500 transition-colors">About Us</a>
        </nav>

        {/* Dynamic User States Right End Alignment */}
        <div className="flex items-center space-x-6">
          {isLoggedIn ? (
            <div className="flex items-center space-x-6">
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-orange-600 text-[10px] font-bold text-white flex items-center justify-center rounded-full border border-white">3</span>
              </button>
              <div className="h-6 w-px bg-slate-200" />
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600 font-black text-sm shadow-sm">
                  AJ
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs text-slate-400 font-bold">Hi, {userName}</p>
                  <select 
                    onChange={(e) => e.target.value === "Logout" && handleLogout()}
                    className="bg-transparent text-sm font-black text-slate-800 outline-none cursor-pointer p-0 border-0 focus:ring-0"
                  >
                    <option>My Profile</option>
                    <option>Settings</option>
                    <option value="Logout">Logout</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 border border-slate-200 hover:border-slate-800 rounded-xl text-sm font-bold transition-all">Log In</button>
              <button className="px-5 py-2.5 bg-[#c95f24] hover:bg-orange-700 text-white font-bold rounded-xl text-sm transition-all shadow-md">Sign Up</button>
            </div>
          )}
        </div>
      </header>

      {/* ───── SPLIT WORKSPACE: SIDEBAR + CONTENT CONTAINER (Offset for Navbar height) ───── */}
      <div className="flex flex-1 pt-20">
        
        {/* ───── 2. LEFT NAVIGATION SIDEBAR (Sticky workspace control layout) ───── */}
        <aside className="w-64 bg-white border-r border-slate-100 flex flex-col justify-between shrink-0 hidden md:flex h-[calc(100vh-5rem)] sticky top-20 z-30">
          <div className="pt-6">
            <nav className="px-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200 ${
                      isActive 
                        ? "bg-[#c95f24] text-white shadow-md shadow-orange-700/10" 
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon className={`w-5 h-5 mr-3 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                    {item.name}
                  </button>
                );
              })}

              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 text-sm font-bold rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
              >
                <LogOut className="w-5 h-5 mr-3 text-slate-400" />
                Logout
              </button>
            </nav>
          </div>

          {/* Sidebar Banner Promotion Card */}
          <div className="p-4">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-4 border border-orange-100 relative overflow-hidden">
              <h4 className="font-extrabold text-xs text-slate-900 leading-snug">Book your next journey with ease.</h4>
              <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Safe, Reliable, Affordable</p>
              <div className="mt-3 rounded-xl overflow-hidden shadow-sm h-20 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&auto=format&fit=crop&q=60')` }} />
            </div>
          </div>
        </aside>

        {/* ───── 3. MAIN WORKSPACE PANEL CONTENT ───── */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]">
          <main className="flex-1 p-4 sm:p-8 space-y-8 w-full max-w-[1400px] mx-auto">
            
            {/* HERO BLOCK WITH SEARCH CONTAINER */}
            <section className="rounded-[2.5rem] overflow-hidden bg-cover bg-center relative min-h-[360px] flex flex-col justify-between p-8 border border-slate-100 shadow-sm transition-all duration-300" 
              style={{ backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95) 45%, rgba(255,255,255,0.3)), url('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200&auto=format&fit=crop&q=80')` }}
            >
              <div className="max-w-md space-y-2.5 mt-4">
                <span className="text-[10px] uppercase font-black text-[#c95f24] tracking-widest bg-orange-100/70 px-3 py-1 rounded-full">Dashboard Booking Hub</span>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight pt-1">Travel Smarter,<br />Travel Better</h2>
                <p className="text-sm font-semibold text-slate-500 leading-relaxed">Find and book the best verified bus tickets across India with Travio instantly.</p>
              </div>

              {/* INTEGRATED SEARCH HUB GRID OVERLAY */}
              <div className="w-full bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl shadow-slate-900/5 border border-white mt-8 flex flex-wrap lg:flex-nowrap items-center gap-4">
                <div className="flex-1 min-w-[180px] border border-slate-200/80 bg-white rounded-xl px-4 py-2.5 flex items-center space-x-3 focus-within:border-orange-300 transition-all">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <div className="w-full">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">From</label>
                    <input type="text" placeholder="Enter source" className="w-full bg-transparent p-0 border-none outline-none text-sm font-bold placeholder:text-slate-300 focus:ring-0 mt-0.5" />
                  </div>
                </div>

                <button type="button" className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-full transition shadow-sm shrink-0">
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                <div className="flex-1 min-w-[180px] border border-slate-200/80 bg-white rounded-xl px-4 py-2.5 flex items-center space-x-3 focus-within:border-orange-300 transition-all">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <div className="w-full">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">To</label>
                    <input type="text" placeholder="Enter destination" className="w-full bg-transparent p-0 border-none outline-none text-sm font-bold placeholder:text-slate-300 focus:ring-0 mt-0.5" />
                  </div>
                </div>

                <div className="flex-1 min-w-[160px] border border-slate-200/80 bg-white rounded-xl px-4 py-2.5 flex items-center space-x-3 focus-within:border-orange-300 transition-all">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <div className="w-full">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">Date</label>
                    <input type="text" placeholder="Select date" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'} className="w-full bg-transparent p-0 border-none outline-none text-sm font-bold placeholder:text-slate-300 focus:ring-0 mt-0.5 text-slate-700 cursor-pointer" />
                  </div>
                </div>

                <button className="bg-[#c95f24] hover:bg-orange-700 text-white font-black px-8 py-4 rounded-xl text-sm transition-all shadow-md shadow-orange-700/15 shrink-0 w-full lg:w-auto h-full">
                  Search Buses
                </button>
              </div>
            </section>

            {/* 4-COLUMN QUICK FEATURES */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: "Quick Booking", desc: "Book tickets in just few clicks", color: "bg-blue-500/10 text-blue-600", icon: ClockIcon },
                { title: "My Bookings", desc: "View your upcoming and past trips", color: "bg-emerald-500/10 text-emerald-600", icon: TicketIcon },
                { title: "My Wallet", desc: "Check balance and history", color: "bg-amber-500/10 text-amber-600", icon: Wallet },
                { title: "Exclusive Offers", desc: "Grab the best deals and discounts", color: "bg-rose-500/10 text-rose-600", icon: TagIcon },
              ].map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl flex items-start space-x-4 shadow-sm hover:shadow-md transition cursor-pointer group">
                    <div className={`p-3.5 rounded-2xl shrink-0 transition-transform group-hover:scale-105 ${feature.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-800 tracking-tight">{feature.title}</h4>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5 leading-normal">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* DATA ENTITY LAYOUT ROW GRID */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* ROUTES PANEL (7/12 layout block) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-800 tracking-tight">Popular Routes</h3>
                  <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {popularRoutes.map((route, idx) => (
                    <div key={idx} className="bg-white border border-slate-100 p-3.5 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition">
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <img src={route.image} alt={route.from} className="w-12 h-12 rounded-xl object-cover shadow-sm shrink-0" />
                        <div className="min-w-0">
                          <p className="font-black text-sm text-slate-800 truncate">{route.from} ↔ {route.to}</p>
                          <p className="text-xs font-bold text-slate-400 mt-0.5">From <span className="text-slate-700 font-extrabold">{route.price}</span></p>
                        </div>
                      </div>
                      <button className="text-[11px] font-black text-orange-600 hover:text-white hover:bg-orange-600 shrink-0 bg-orange-50 px-3 py-1.5 rounded-lg transition-all">
                        View Buses
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* RECENT BOOKINGS (5/12 layout block) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-800 tracking-tight">My Bookings</h3>
                  <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden p-2 space-y-1">
                  {userBookings.map((booking, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                      <div className="flex items-center space-x-4 min-w-0">
                        <div className="p-2.5 bg-slate-50 rounded-xl text-slate-500 group-hover:bg-white group-hover:shadow-sm border border-transparent transition-all">
                          <Calendar className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="min-w-0">
                          <h5 className="font-black text-sm text-slate-800 truncate">{booking.from} to {booking.to}</h5>
                          <p className="text-[11px] font-bold text-slate-400 mt-0.5">{booking.date}  •  {booking.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wide uppercase
                          ${booking.status === "Confirmed" ? "bg-emerald-50 text-emerald-700" : ""}
                          ${booking.status === "Pending" ? "bg-amber-50 text-amber-700" : ""}
                          ${booking.status === "Cancelled" ? "bg-rose-50 text-rose-700" : ""}
                        `}>
                          {booking.status}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                      </div>
                    </div>
                  ))}
                  <div className="text-center pt-2 pb-1 border-t border-slate-50">
                    <button className="text-[11px] font-black text-orange-600/80 hover:text-orange-700 tracking-wide uppercase">+2 more bookings</button>
                  </div>
                </div>
              </div>
            </section>

            {/* CORE VALUE STRIP */}
            <section className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left divide-y md:divide-y-0 md:divide-x divide-slate-100">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-3 p-2">
                <Headphones className="w-5 h-5 text-[#c95f24] mb-2 sm:mb-0 shrink-0" />
                <div className="text-center sm:text-left">
                  <h6 className="text-xs font-black text-slate-800">24/7 Support</h6>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">We are here to help</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-3 p-2 pt-4 sm:pt-2 md:pl-6">
                <ShieldCheck className="w-5 h-5 text-[#c95f24] mb-2 sm:mb-0 shrink-0" />
                <div className="text-center sm:text-left">
                  <h6 className="text-xs font-black text-slate-800">Secure Payments</h6>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">100% secure processing</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-3 p-2 pt-4 sm:pt-2 md:pl-6">
                <RefreshCw className="w-5 h-5 text-[#c95f24] mb-2 sm:mb-0 shrink-0" />
                <div className="text-center sm:text-left">
                  <h6 className="text-xs font-black text-slate-800">Easy Refunds</h6>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">Hassle-free transfers</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-3 p-2 pt-4 sm:pt-2 md:pl-6">
                <ThumbsUp className="w-5 h-5 text-[#c95f24] mb-2 sm:mb-0 shrink-0" />
                <div className="text-center sm:text-left">
                  <h6 className="text-xs font-black text-slate-800">Trusted Platform</h6>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">Millions of happy travelers</p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* ───── 4. LANDING PAGE EXTENDED CORPORATE FOOTER HUB ───── */}
      <footer className="bg-slate-950 text-white px-8 pt-16 pb-8 border-t border-slate-900 shadow-inner z-40 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-slate-800 pb-12">
            <div className="col-span-2 md:col-span-1">
              <h2 className="text-2xl font-black text-[#c95f24] tracking-wide">TRAVIO</h2>
              <p className="text-slate-400 mt-4 text-xs font-semibold leading-relaxed max-w-xs">
                India’s premium certified passenger transit booking marketplace platform engine. Safe, fast, and affordable.
              </p>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Company</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400">
                <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-white cursor-pointer transition-colors">Press</li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Support</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400">
                <li className="hover:text-white cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Cancellation</li>
                <li className="hover:text-white cursor-pointer transition-colors">Safety</li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide uppercase text-slate-200 mb-4">Legal</h3>
              <ul className="space-y-2.5 text-xs font-bold text-slate-400 mb-5">
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</li>
                <li className="hover:text-white cursor-pointer transition-colors">Refund Policy</li>
              </ul>
              <div className="flex gap-4 text-slate-500 font-bold text-xs">
                <span className="hover:text-white cursor-pointer transition-colors">FB</span>
                <span className="hover:text-white cursor-pointer transition-colors">IG</span>
                <span className="hover:text-white cursor-pointer transition-colors">TW</span>
                <span className="hover:text-white cursor-pointer transition-colors">YT</span>
              </div>
            </div>
          </div>
          <div className="text-center text-[11px] font-bold text-slate-600 mt-8 tracking-wide">
            © 2026 TRAVIO. All rights reserved. Built with pride for commuters across India.
          </div>
        </div>
      </footer>

    </div>
  );
}