"use client";

import { useState } from "react";

const options = [
  {
    id: 1,
    title: "Mutual Funds",
    description:
      "Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns.",
  },
  {
    id: 2,
    title: "Bonds",
    description:
      "Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow.",
  },
  {
    id: 3,
    title: "Invoice Discounting",
    description:
      "Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions.",
  },
];

export default function WealthOptions() {
  const [active, setActive] = useState(0);

  return (
    <section className="mt-16 md:mt-24 lg:mt-[160px]">
      
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-[32px] font-semibold text-[#294F7C]">
          Multiple ways to grow your wealth
        </h2>
        <p className="text-[#6B7280] mt-2 text-xs sm:text-sm">
          Diversified investment options selected and optimized by WealthUp.
        </p>
      </div>

      {/* Top Cards */}
      <div className="flex justify-center gap-4 sm:gap-6 md:gap-10 mt-8 md:mt-10 flex-wrap">
        {options.map((item, index) => {
          const isActive = active === index;

          return (
            <div
              key={item.id}
              onClick={() => setActive(index)}
              className={`
                w-[120px] sm:w-[150px] md:w-[180px]
                h-[70px] sm:h-[90px] md:h-[100px]

                rounded-xl md:rounded-2xl
                flex items-center justify-center text-center

                text-xs sm:text-sm font-medium
                cursor-pointer

                transition-all duration-300
                rotate-[-30deg]

                ${isActive
                  ? "bg-[#294F7C] text-white shadow-xl "
                  : "bg-white/40 text-[#294F7C] border border-white/40 backdrop-blur-md "
                }
              `}
            >
              {item.title}
            </div>
          );
        })}
      </div>

      {/* Bottom Card */}
      <div className="mt-8 md:mt-12 rounded-xl md:rounded-2xl border border-[#6EA8FE] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {options.map((item, index) => {
            const isActive = active === index;

            return (
              <div
                key={item.id}
                className={`
                  p-4 sm:p-5 md:p-6
                  transition-all duration-300

                  ${isActive
                    ? "bg-[#294F7C] text-white"
                    : "bg-white/30 text-[#294F7C]"
                  }
                `}
              >
                <h3 className="font-semibold mb-2 text-sm sm:text-base">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}