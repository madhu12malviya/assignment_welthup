"use client";

export default function WhyWealthUp() {
  const cards = [
    "Handpicked Investments",
    "Capitalizing on Opportunities",
    "Optimized for Tax Efficiency",
  ];

  return (
    <section className="mt-16 md:mt-24 lg:mt-[160px]">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-[32px] font-semibold text-[#294F7C]">
          Why Your Wealth Grows Faster With WealthUp
        </h2>

        <p className="text-[#6B7280] mt-2 text-xs sm:text-sm">
          A smarter investment approach combining expert-curated opportunities,
          dynamic portfolio adjustments, and tax-efficient strategies.
        </p>
      </div>

      {/* Cards */}
      <div
        className="
        flex justify-center
        gap-4 sm:gap-6 md:gap-10
        mt-8 md:mt-12

        flex-col sm:flex-row
        items-center
      "
      >
        {cards.map((title, index) => (
          <div
            key={index}
            className="
            relative
            w-full max-w-[280px] sm:max-w-[260px] md:w-[300px]
            h-[180px] sm:h-[200px] md:h-[220px]

            rounded-xl md:rounded-[20px]
            overflow-hidden

            bg-white/10 backdrop-blur-xl
            border border-white/30

            shadow-[0px_10px_40px_rgba(0,0,0,0.08)]
          "
          >
            <div
              className="
              absolute  left-1/2 -translate-x-1/2
              w-[92%]

              py-3 sm:py-4 md:py-[15px]

              flex items-center justify-center text-center

              bg-[#294F7C] text-white
              text-xs sm:text-sm md:text-base font-medium

              rounded-b-[16px] 
            "
            >
              {title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
