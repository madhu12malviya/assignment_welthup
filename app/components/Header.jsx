"use client";
import logo from "../../public/assets/images/logo.svg";

export default function Header() {
  return (
    <header
      className="
      w-full
      flex items-center justify-between

      px-4 sm:px-6 md:px-10 lg:px-[120px] xl:px-[200px]
      py-4 sm:py-5 md:py-6

      bg-[linear-gradient(180deg,#EAF4FB_0%,#CFE6F7_100%)]
      border-b border-white/30
      shadow-[0px_6px_20px_rgba(0,0,0,0.05)]
    "
    >
      {/* Logo */}
      <img
        src={logo.src}
        alt="logo"
        className="w-[100px] sm:w-[110px] md:w-[126px] h-auto"
      />

      {/* Login Button */}
      <button
        className="
        px-4 sm:px-5 md:px-6
        py-1.5 sm:py-2

        rounded-full
        text-xs sm:text-sm font-medium
        text-[#294F7C]

        bg-white/40 backdrop-blur-md
        border border-white/40

        shadow-[0px_4px_10px_rgba(47,79,115,0.2)]
        hover:scale-105 transition
      "
      >
        Login
      </button>
    </header>
  );
}
