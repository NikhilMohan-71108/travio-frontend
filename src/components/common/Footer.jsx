export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-10 relative overflow-hidden">
      
      <div className="absolute inset-0 flex items-center justify-center text-[180px] font-black opacity-[0.03] pointer-events-none select-none">
        TRAVIO
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-14">

          {/* Brand */}
          <div>
            <h2 className="text-4xl font-black text-[#c95f24] mb-5">
              Travio
            </h2>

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

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
          <p>© 2025 Travio Technologies Pvt Ltd.</p>
          <p>Crafted for modern travelers across India ✨</p>
        </div>

      </div>
    </footer>
  );
}