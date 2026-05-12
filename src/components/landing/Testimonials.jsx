export default function Testimonials({ testimonials = [] }) {
  return (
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
  );
}