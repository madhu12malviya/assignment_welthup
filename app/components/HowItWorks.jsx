"use client";

import Image from "next/image";
import icon1 from "../../public/assets/images/goal.svg";
import icon2 from "../../public/assets/images/person.svg";
import Rectangle from "../../public/assets/images/Rectangle.svg";



export default function HowItWorks() {
  return (
    <section className="mt-[160px]">

      {/* Heading */}
      <div className="text-center">
        <h2 className="text-[32px] font-semibold text-[#294F7C]">
          How it Works?
        </h2>
        <p className="text-[#6B7280] text-sm mt-2">
          India &apos;s most intelligent investment platform
        </p>
      </div>

      {/* CARD 1 */}
      <div className="mt-12 relative rounded-[20px] border border-[#6EA8FE] overflow-hidden">

        {/* Gradient Background */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#FFFFFF_0%,#CFE6F7_100%)] opacity-70" />

        <div className="relative z-10 flex items-center justify-between p-8">

          {/* LEFT CONTENT */}
          <div className="max-w-[500px]">

            {/* Icon */}
            <div className="w-[50px] h-[50px] rounded-full border border-[#6EA8FE] flex items-center justify-center mb-4 bg-white">
              <Image src={icon1} alt="" width={20} height={20} />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-[#294F7C]">
              Define Your Goal
            </h3>

            {/* Description */}
            <p className="text-sm text-[#294F7C]/80 mt-2 leading-relaxed">
              Start by defining what you want to achieve whether it&apos;s buying a car,
              travelling, or building long-term wealth. Tell us the goal amount
              and timeline, and we&apos;ll create a personalized investment plan to
              help you get there.
            </p>

            {/* Progress Bar */}
            <div className="flex gap-3 mt-6">
              <div className="w-[200px] h-[6px] bg-[#294F7C] rounded-full" />
              <div className="w-[40px] h-[6px] bg-[#294F7C]/20 rounded-full" />
              <div className="w-[40px] h-[6px] bg-[#294F7C]/20 rounded-full" />
              <div className="w-[40px] h-[6px] bg-[#294F7C]/20 rounded-full" />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={Rectangle.src}
              alt="phone"
              width={204}
              height={310}
              className="rotate-[15deg] drop-shadow-[0px_20px_40px_rgba(0,0,0,0.2)]"
            />

            {/* Small Avatar Badge */}
            
          </div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="mt-8 relative rounded-[20px] border border-[#6EA8FE] overflow-hidden">

        {/* Gradient Background */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#FFFFFF_0%,#CFE6F7_100%)] opacity-70" />

        <div className="relative z-10 p-8">

          {/* Icon */}
          <div className="w-[50px] h-[50px] rounded-full border border-[#6EA8FE] flex items-center justify-center mb-4 bg-white">
            <Image src={icon2} alt="" width={20} height={20} />
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-[#294F7C]">
            Setup Your Investment Account
          </h3>

          {/* Description */}
          <p className="text-sm text-[#294F7C]/80 mt-2 leading-relaxed max-w-[500px]">
            Complete a simple and secure account setup with quick KYC verification.
            This allows you to invest seamlessly through regulated platforms and
            start building your portfolio.
          </p>
        </div>
      </div>
    </section>
  );
}