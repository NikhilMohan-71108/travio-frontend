export default function LandingPage() {
  const routes = [
    {
      title: "Mumbai → Pune",
      time: "3h",
      operators: "22",
      type: "AC Sleeper",
      price: "249",
      tag: "Hot",
      color: "from-blue-900 via-blue-700 to-cyan-500",
    },
    {
      title: "Bangalore → Mysore",
      time: "3h",
      operators: "14",
      type: "Multi-axle",
      price: "199",
      tag: "Scenic",
      color: "from-green-900 via-emerald-700 to-lime-500",
    },
    {
      title: "Jaipur → Delhi",
      time: "5h",
      operators: "31",
      type: "AC Volvo",
      price: "399",
      tag: "Fast Track",
      color: "from-orange-900 via-orange-700 to-yellow-500",
    },
  ];
 
  const offers = [
    {
      title: "Weekend Escape",
      discount: "15% OFF",
      code: "WEEKEND15",
      color: "from-orange-500 via-red-500 to-pink-500",
      desc: "Get exclusive weekend discounts on all premium routes.",
    },
    {
      title: "Student Special",
      discount: "10% OFF",
      code: "STUDENT10",
      color: "from-green-500 via-emerald-600 to-teal-500",
      desc: "Affordable travel for students across India.",
    },
    {
      title: "Midnight Saver",
      discount: "25% OFF",
      code: "NIGHT25",
      color: "from-indigo-600 via-blue-700 to-sky-500",
      desc: "Late-night rides with massive discounts.",
    },
  ];
 
  const features = [
    "Live Bus Tracking",
    "Instant Booking",
    "Seat Selection",
    "Best Fare Guarantee",
    "Easy Cancellations",
    "Overnight Comfort",
    "Safe & Insured",
    "Paperless Tickets",
  ];
 
  const testimonials = [
    {
      name: "Priya Ramesh",
      route: "Mumbai → Goa",
      review:
        "Booked a Mumbai–Goa overnight trip in under 2 minutes. Live tracking gave my family updates.",
      initials: "PR",
    },
    {
      name: "Arjun Khanna",
      route: "Bangalore → Chennai",
      review:
        "The seat selection is amazing. Travio knows exactly what road warriors need.",
      initials: "AK",
    },
    {
      name: "Sunita Mehta",
      route: "Delhi → Jaipur",
      review:
        "Cancelled my ticket 5 hours before departure and got full refund quickly.",
      initials: "SM",
    },
  ];
 
  return (
    <div className="bg-[#f4efe8] overflow-x-hidden text-black">
 
      {/* ── HERO ── */}
      <section className="relative min-h-screen overflow-hidden">
 
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute left-0 top-0 w-1/2 h-full bg-[#efebe4]" />
          <div className="absolute right-0 top-0 w-1/2 h-full bg-[#e8dfcf]" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        </div>
 
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
 
          {/* NAVBAR */}
          
          <nav className="flex items-center justify-between px-6 py-4">
            {/* LEFT SIDE */}
            <div className="flex flex-col">
                {/* Logo + Travio */}
            <div className="flex items-center gap-2">
              <img
             src="src/assets/images/logo.jpg"
              alt="Travio Logo"
               className="w-12 h-12 object-contain"
               />

            <h1 className="text-4xl font-black text-[#c95f24] tracking-wide">
              Travio  
            </h1>
            </div>
            {/* Tagline under Travio */}
                <p className="text-sm text-gray-700 font-semibold ml-16">
                 Where Every Journey Begins
                 </p>
              </div>
           <div className="hidden md:flex gap-6 text-sm font-semibold ml-[-20px]">
              <a href="/" className="hover:text-[#c95f24] transition">Bookings</a>
              <a href="/" className="hover:text-[#c95f24] transition">Offers</a>
              <a href="/" className="hover:text-[#c95f24] transition">Help?</a>
              
            </div>
 
            <button className="bg-[#c95f24] text-white px-6 py-3 rounded-full hover:scale-105 transition-all shadow-xl">
              Login/SignUp
            </button>
          </nav>
 
          {/* HERO CONTENT */}
          <div className="grid lg:grid-cols-2 gap-10 items-center mt-10">
 
            {/* LEFT */}
            <div>
 
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Travel{" "}
                <span className="italic text-[#c95f24]">Smarter</span>
                <br />
                Across India
              </h1>
 
              <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl">
                Book premium bus journeys with real-time tracking, instant
                booking and seamless travel experiences.
              </p>
 
              {/* SEARCH CARD */}
              <div className="mt-12 bg-white/80 backdrop-blur-xl rounded-[30px] p-6 shadow-2xl border border-white/40">
                <div className="flex gap-4 mb-5">
                  <button className="bg-[#c95f24] text-white px-5 py-2 rounded-full text-sm shadow-lg">
                    One Way
                  </button>
                  <button className="text-gray-500 text-sm">Round Trip</button>
                </div>
 
                <div className="grid md:grid-cols-4 gap-3">
                  <div className="bg-[#efe6d5] rounded-2xl p-4 hover:scale-105 transition">
                    <p className="text-xs text-gray-500">FROM</p>
                    <h3 className="font-bold mt-1">Mumbai</h3>
                  </div>
 
                  <div className="bg-[#efe6d5] rounded-2xl p-4 hover:scale-105 transition">
                    <p className="text-xs text-gray-500">TO</p>
                    <h3 className="font-bold mt-1">Pune</h3>
                  </div>
 
                  <div className="bg-[#efe6d5] rounded-2xl p-4 hover:scale-105 transition">
                    <p className="text-xs text-gray-500">DATE</p>
                    <h3 className="font-bold mt-1">15-06-2025</h3>
                  </div>
 
                  <button className="bg-[#c95f24] text-white rounded-2xl font-semibold hover:scale-105 transition-all shadow-lg">
                    Search
                  </button>
                </div>
              </div>
            </div>
 
            {/* RIGHT — Bus */}
           <div className="w-[440px] h-[190px] bg-[#1c1a18] rounded-[35px] relative shadow-[0_30px_60px_rgba(0,0,0,0.4)] hover:scale-105 transition-all duration-500 animate-busMove">
 
              {/* <div className="absolute top-10 right-10 bg-white rounded-2xl px-5 py-3 shadow-2xl animate-bounce">
                <p className="text-xs text-gray-400">Available</p>
                <h3 className="font-bold">24 Seats</h3>
              </div>
 
              <div className="absolute top-40 right-0 bg-white rounded-2xl px-5 py-3 shadow-2xl">
                <p className="text-xs text-gray-400">Departs</p>
                <h3 className="font-bold">06:00 AM</h3>
              </div>
 
              <div className="absolute bottom-28 left-0 bg-white rounded-2xl px-5 py-3 shadow-2xl">
                <p className="text-xs text-gray-400">From</p>
                <h3 className="font-bold">₹249</h3>
              </div>
  */}
              <div className="w-[440px] h-[190px] bg-[#1c1a18] rounded-[35px] relative shadow-[0_30px_60px_rgba(0,0,0,0.4)] hover:scale-105 transition-all duration-500">
                <div className="flex gap-3 absolute top-6 left-6">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="w-10 h-8 bg-gradient-to-b from-blue-300 to-blue-700 border border-blue-200 rounded-lg"
                    />
                  ))}
                </div>
 
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-[#c95f24] text-5xl font-black tracking-[10px]">
                    TRAVIO
                  </h2>
                </div>
 
                <div className="absolute right-2 top-20 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                <div className="absolute left-2 top-20 w-4 h-4 bg-orange-400 rounded-full animate-pulse" />
 
                <div className="absolute -bottom-5 left-16 w-14 h-14 bg-black rounded-full border-[8px] border-gray-700" />
                <div className="absolute -bottom-5 right-16 w-14 h-14 bg-black rounded-full border-[8px] border-gray-700" />
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* ── POPULAR ROUTES ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="uppercase tracking-[6px] text-[#c95f24] text-xs font-semibold mb-4">
          Popular Routes
        </p>
 
        <h2 className="text-5xl font-black leading-tight mb-16">
          Top{" "}
          <span className="italic text-[#c95f24]">Destinations</span>
          <br />
          This Season
        </h2>
 
        <div className="grid md:grid-cols-3 gap-8">
          {routes.map((route, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] overflow-hidden shadow-xl hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              <div
                className={`h-56 bg-gradient-to-br ${route.color} p-6 flex flex-col justify-between relative`}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
 
                <div className="flex justify-end">
                  <span className="bg-white text-[#c95f24] px-3 py-1 rounded-full text-xs font-bold">
                    {route.tag}
                  </span>
                </div>
 
                <h3 className="text-white text-3xl font-black">{route.title}</h3>
              </div>
 
              <div className="p-6">
                <div className="flex justify-between text-gray-500 text-sm mb-5">
                  <span>{route.time}</span>
                  <span>{route.operators} operators</span>
                  <span>{route.type}</span>
                </div>
 
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-3xl font-black">₹{route.price}</h3>
                    <p className="text-gray-400 text-sm">onwards</p>
                  </div>
 
                  <button className="bg-[#c95f24] text-white px-5 py-3 rounded-xl hover:scale-105 transition shadow-lg">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── OFFERS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="uppercase tracking-[6px] text-[#c95f24] text-xs font-semibold mb-4">
          Exclusive Offers
        </p>
 
        <h2 className="text-5xl font-black leading-tight mb-16">
          Save More On
          <br />
          <span className="italic text-[#c95f24]">Every Journey</span>
        </h2>
 
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-[35px] bg-gradient-to-br ${offer.color} p-8 shadow-2xl text-white hover:-translate-y-3 hover:rotate-1 transition-all duration-500`}
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
 
              <div className="relative z-10 flex justify-between items-start mb-10">
                <div>
                  <p className="uppercase tracking-[4px] text-xs text-white/70 mb-2">
                    Limited Offer
                  </p>
                  <h3 className="text-5xl font-black">{offer.discount}</h3>
                </div>
 
                <span className="bg-white text-black text-xs font-bold px-4 py-2 rounded-full">
                  ACTIVE
                </span>
              </div>
 
              <div className="relative z-10 mb-8">
                <h4 className="text-3xl font-bold mb-3">{offer.title}</h4>
                <p className="text-white/80 leading-relaxed">{offer.desc}</p>
              </div>
 
              <div className="relative z-10 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-5 mb-8">
                <p className="text-xs uppercase tracking-[3px] text-white/60 mb-2">
                  Coupon Code
                </p>
                <div className="flex items-center justify-between">
                  <h5 className="text-2xl font-black tracking-[4px]">{offer.code}</h5>
                  <button className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition-all">
                    Copy
                  </button>
                </div>
              </div>
 
              <button className="relative z-10 w-full bg-white text-black py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all shadow-xl">
                Claim Offer
              </button>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── FEATURES ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="uppercase tracking-[6px] text-[#c95f24] text-xs font-semibold mb-4">
          Why Travio
        </p>
 
        <h2 className="text-5xl font-black leading-tight mb-16">
          Built for the{" "}
          <span className="italic text-[#c95f24]">Modern Traveler</span>
        </h2>
 
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-[24px] p-6 shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-[#f4efe8] flex items-center justify-center text-[#c95f24] font-black text-lg flex-shrink-0">
                ✓
              </div>
              <p className="font-semibold text-sm">{feature}</p>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── TESTIMONIALS ── */}
      <section className="relative bg-[#efe8db] py-28 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl" />
 
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="uppercase tracking-[6px] text-[#c95f24] text-xs font-semibold mb-4">
            Travelers Love Us
          </p>
 
          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-16">
            Real Stories,
            <br />
            <span className="italic text-[#c95f24]">Real Journeys</span>
          </h2>
 
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[32px] p-8 shadow-xl hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-orange-200/30 rounded-full blur-2xl" />
 
                <div className="flex gap-1 text-[#c95f24] text-xl mb-6">
                  ★★★★★
                </div>
 
                <p className="text-gray-600 leading-relaxed mb-10 text-[15px]">
                  {item.review}
                </p>
 
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c95f24] to-orange-700 text-white flex items-center justify-center font-black text-lg shadow-lg">
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-black text-lg">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.route}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ── DOWNLOAD APP ── */}
      <section className="relative bg-[#f4efe8] py-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
 
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
 
          {/* LEFT */}
          <div>
            <p className="uppercase tracking-[6px] text-[#c95f24] text-xs font-semibold mb-4">
              Download The App
            </p>
 
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
              Your Journey,
              <br />
              In Your{" "}
              <span className="italic text-[#c95f24]">Pocket</span>
            </h2>
 
            <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-xl">
              Book tickets, track buses live, manage cancellations and enjoy
              smooth premium travel experiences directly from your phone.
            </p>
 
            <div className="flex flex-wrap gap-5 mb-14">
              <button className="bg-black text-white px-8 py-4 rounded-2xl hover:scale-105 transition-all shadow-xl">
                🍎 App Store
              </button>
              <button className="bg-[#c95f24] text-white px-8 py-4 rounded-2xl hover:scale-105 transition-all shadow-xl">
                ▶ Google Play
              </button>
            </div>
 
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <h3 className="text-4xl font-black text-[#c95f24]">4.9★</h3>
                <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                  App Rating
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <h3 className="text-4xl font-black text-[#c95f24]">2M+</h3>
                <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                  Downloads
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <h3 className="text-4xl font-black text-[#c95f24]">50K+</h3>
                <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                  Reviews
                </p>
              </div>
            </div>
          </div>
 
          {/* RIGHT — Phone */}
          <div className="flex justify-center">
            <div className="w-[340px] h-[680px] bg-black rounded-[55px] p-4 shadow-[0_40px_80px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-500">
              <div className="w-full h-full bg-[#f5f1ea] rounded-[45px] overflow-hidden relative">
 
                <div className="bg-gradient-to-r from-[#c95f24] to-orange-700 text-white text-center p-6">
                  <h3 className="text-3xl font-black tracking-wide">Travio</h3>
                  <p className="text-sm opacity-80 mt-1">Smart Travel Experience</p>
                </div>
 
                <div className="p-5 space-y-5">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="bg-white rounded-3xl p-5 shadow-lg hover:scale-[1.02] transition-all"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-black text-lg">Mumbai → Pune</h4>
                          <p className="text-sm text-gray-500">AC Sleeper • 06:00 AM</p>
                        </div>
                        <span className="bg-[#c95f24] text-white text-xs px-3 py-1 rounded-full h-fit">
                          FAST
                        </span>
                      </div>
 
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-gray-400 text-xs">Starting From</p>
                          <span className="text-3xl font-black">₹249</span>
                        </div>
                        <button className="bg-black text-white px-5 py-3 rounded-2xl text-sm hover:scale-105 transition-all">
                          Book
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
 
                <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex justify-around">
                  <div className="text-[#c95f24] font-bold">Home</div>
                  <div className="text-gray-400">Tickets</div>
                  <div className="text-gray-400">Wallet</div>
                  <div className="text-gray-400">Profile</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* ── FOOTER ── */}
      <footer className="bg-black text-white pt-24 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-[180px] font-black opacity-[0.03] pointer-events-none select-none">
          TRAVIO
        </div>
 
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-14">
 
            {/* Brand */}
            <div>
              <h2 className="text-4xl font-black text-[#c95f24] mb-5">Travio</h2>
              <p className="text-gray-400 leading-relaxed">
                Hassle-free premium bus travel across India with smarter booking
                and real-time journey updates.
              </p>
              <div className="flex gap-4 mt-6">
                {["F", "I", "X"].map((icon) => (
                  <div
                    key={icon}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c95f24] transition cursor-pointer font-bold"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>
 
            {/* Company */}
            <div>
              <h3 className="font-black text-lg mb-6">Company</h3>
              <ul className="space-y-4 text-gray-400">
                {["About Us", "Careers", "Press", "Blog"].map((item) => (
                  <li key={item} className="hover:text-white transition cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
 
            {/* Support */}
            <div>
              <h3 className="font-black text-lg mb-6">Support</h3>
              <ul className="space-y-4 text-gray-400">
                {["Help Centre", "Track Bus", "Refunds", "Contact"].map((item) => (
                  <li key={item} className="hover:text-white transition cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
 
            {/* Legal */}
            <div>
              <h3 className="font-black text-lg mb-6">Legal</h3>
              <ul className="space-y-4 text-gray-400">
                {["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Sitemap"].map(
                  (item) => (
                    <li key={item} className="hover:text-white transition cursor-pointer">
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
 
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
            <p>© 2025 Travio Technologies Pvt Ltd.</p>
            <p>Crafted for modern travelers across India ✨</p>
          </div>
        </div>
      </footer>
 
    </div>
  );
}
 