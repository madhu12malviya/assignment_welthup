"use client";

import Image from "next/image";

import dpiit from "../../public/assets/images/dpiit.svg";
import nvidia from "../../public/assets/images/nvidia.svg";
import razorpay from "../../public/assets/images/razorpay.svg";
import amfi from "../../public/assets/images/amfi.svg";
import wadhwani from "../../public/assets/images/wadhwani.svg";

export default function BackedBy() {
  return (
    <section className="mt-16 md:mt-24 lg:mt-[160px]">
      <div
        className="
        w-full
        rounded-2xl
        border border-white/40
        bg-white/20
        backdrop-blur-xl
        shadow-md

        py-4 sm:py-8
        px-2 sm:px-6 md:px-10
      "
      >
        <h3 className="text-center text-xs sm:text-sm md:text-base text-[#294F7C] mb-4 sm:mb-6 font-semibold">
          Backed By
        </h3>

        <div
          className="
          flex items-center justify-center
          gap-6 sm:gap-8 md:gap-10
          flex-wrap
        "
        >
          <Image src={dpiit} alt="dpiit" className="h-5 sm:h-6 md:h-7 w-auto" />

          <span
            className="
            flex items-center justify-center
            text-lg sm:text-xl md:text-2xl
            font-semibold
            text-[#E36A5D]
          "
          >
            #startupindia
          </span>

          <Image
            src={nvidia}
            alt="nvidia"
            className="h-5 sm:h-6 md:h-7 w-auto"
          />
          <Image
            src={razorpay}
            alt="razorpay"
            className="h-5 sm:h-6 md:h-7 w-auto"
          />
          <Image src={amfi} alt="amfi" className="h-5 sm:h-6 md:h-7 w-auto" />
          <Image
            src={wadhwani}
            alt="wadhwani"
            className="h-5 sm:h-6 md:h-7 w-auto"
          />
        </div>
      </div>
    </section>
  );
}
