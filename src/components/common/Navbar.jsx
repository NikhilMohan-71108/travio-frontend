export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4">
      
      {/* LEFT SIDE */}
      <div className="flex flex-col">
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

        <p className="text-sm text-gray-700 font-semibold ml-16">
          Where Every Journey Begins
        </p>
      </div>

      {/* CENTER LINKS */}
      <div className="hidden md:flex gap-12 text-sm font-semibold ml-[-20px]">
        <a href="/" className="hover:text-[#c95f24] transition">Bookings</a>
        <a href="/" className="hover:text-[#c95f24] transition">Offers</a>
        <a href="/" className="hover:text-[#c95f24] transition">Help</a>
      </div>

      {/* RIGHT BUTTON */}
      <button className="bg-[#c95f24] text-white px-6 py-3 rounded-full hover:scale-105 transition-all shadow-xl">
        Login/SignUp
      </button>

    </nav>
  );
}
