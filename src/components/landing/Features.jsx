export default function Features({ features }) {
  return (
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

            <p className="font-semibold text-sm">
              {feature}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}