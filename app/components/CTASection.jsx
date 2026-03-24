"use client";

import perlin from "../../public/assets/images/Perlin.svg";

export default function CTASection() {
  return (
    <section className="mt-16 md:mt-24 lg:mt-[160px]">
      <div
        style={{ backgroundImage: `url(${perlin.src})` }}
        className="
        relative
        w-full
        rounded-2xl md:rounded-[30px]

        px-4 sm:px-6 md:px-10 lg:px-12
        py-6 sm:py-8 md:py-10

        flex flex-col md:flex-row
        items-start md:items-center
        justify-between
        gap-6 md:gap-4

        overflow-hidden

        bg-white/20 backdrop-blur-xl
        border border-white/40
        shadow-[0px_10px_40px_rgba(0,0,0,0.1)]
      "
      >
        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-xl">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-semibold text-[#294F7C]">
            Your Goals Deserve a Plan
          </h2>

          <p className="text-xs sm:text-sm text-[#6B7280] mt-2">
            Start your personalized investment roadmap in minutes.
          </p>
        </div>

        {/* BUTTON */}
        <button
          className="
          relative z-10

          flex items-center justify-center gap-2 sm:gap-3

          w-full md:w-auto

          px-4 sm:px-5 md:px-6
          py-2.5 sm:py-3

          rounded-full
          text-white text-xs sm:text-sm font-medium

          bg-[linear-gradient(90deg,#4A90E2_0%,#2F4F73_100%)]
          shadow-[0px_6px_20px_rgba(47,79,115,0.4)]

          hover:scale-105 transition
        "
        >
          Create your investment plan
          <span className="text-base sm:text-lg">→</span>
        </button>
      </div>
    </section>
  );
}