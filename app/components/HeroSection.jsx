"use client";

import { useState } from "react";
import Image from "next/image";

import car from "../../public/assets/images/car.svg";
import travel from "../../public/assets/images/travel.svg";
import home from "../../public/assets/images/home.svg";
import custom from "../../public/assets/images/custom.png";

import user1 from "../../public/assets/images/RhythmSharma.svg";
import user2 from "../../public/assets/images/PravallikaValiveti.svg";
import user3 from "../../public/assets/images/RidamAgarwal.svg";

const data = [
  { id: 1, title: "Car", image: car },
  { id: 2, title: "Travel", image: travel },
  { id: 3, title: "Home", image: home },
  { id: 4, title: "Custom", image: custom },
];

export default function HeroSection() {
  const [selectedImage, setSelectedImage] = useState(car);
  const [price, setPrice] = useState(30);
  const [time, setTime] = useState(5);

  const getSliderStyle = (val) => {
    const percent = val;
    const highlightStart = Math.max(percent - 6, 0);

    return {
      background: `linear-gradient(
        90deg,
        #4A90E2 0%,
        #4A90E2 ${highlightStart}%,
        #294F7C ${highlightStart}%,
        #294F7C ${percent}%,
        #EAF4FB ${percent}%,
        #EAF4FB 100%
      )`,
    };
  };

  return (
    <section className="w-full min-h-screen py-10 px-4 md:px-10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="flex items-center gap-3 bg-white/40 backdrop-blur-md px-4 py-1 rounded-full w-fit shadow-sm mb-6">
            <div className="flex -space-x-2">
              {[user1, user2, user3].map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt=""
                  className="w-6 h-6 rounded-full border"
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              Trusted by over 2,000 users
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-semibold leading-tight text-[#294F7C]">
            Plan your life <br />
            goals.
            <span className="text-[#4A90E2]">
              {" "}We’ll plan <br /> the investments.
            </span>
          </h1>

          <p className="mt-4 text-gray-500 text-sm max-w-md">
            WealthUp helps you achieve goals through personalised goal based investing.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            {data.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item.image)}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/40 backdrop-blur-md border shadow hover:scale-105 transition cursor-pointer"
              >
                <Image src={item.image} alt="" width={40} height={30} />
                <span className="text-[#294F7C] font-medium">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="w-full max-w-md bg-white/30 backdrop-blur-xl border border-[#6EA8FE] rounded-2xl shadow-lg p-6">
            <h3 className="text-center text-sm font-bold text-[#294F7C] mb-6">
              Buy a car
            </h3>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
              <div className="w-full sm:max-w-[260px]">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Car price</span>
                  <span className="font-semibold text-blue-900">
                    ₹ {price}L
                  </span>
                </div>

                <div className="relative mt-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-4 rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:h-6
                      [&::-webkit-slider-thumb]:w-6
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-blue-900
                      [&::-webkit-slider-thumb]:border-4
                      [&::-webkit-slider-thumb]:border-blue-200"
                    style={getSliderStyle(price)}
                  />

                  <span className="absolute left-0 -bottom-5 text-xs text-gray-500">
                    ₹ 5L
                  </span>
                  <span className="absolute right-0 -bottom-5 text-xs text-gray-500">
                    ₹ 1Cr
                  </span>
                </div>
              </div>

              <div className="w-full sm:w-[180px] bg-white rounded-xl px-5 py-3 shadow text-center">
                <p className="text-xs text-gray-400">Lump Sum</p>
                <p className="text-lg font-semibold text-[#294F7C]">
                  ₹ 11.3L
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="w-full sm:max-w-[260px]">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Time to buy</span>
                  <span className="font-semibold text-blue-900">
                    {time} years
                  </span>
                </div>

                <div className="relative mt-3">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={time}
                    onChange={(e) => setTime(Number(e.target.value))}
                    className="w-full h-4 rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:h-6
                      [&::-webkit-slider-thumb]:w-6
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-blue-900
                      [&::-webkit-slider-thumb]:border-4
                      [&::-webkit-slider-thumb]:border-blue-200"
                    style={getSliderStyle((time / 10) * 100)}
                  />

                  <span className="absolute left-0 -bottom-5 text-xs text-gray-500">
                    1 yr
                  </span>
                  <span className="absolute right-0 -bottom-5 text-xs text-gray-500">
                    10 yr
                  </span>
                </div>
              </div>

              <div className="w-full sm:w-[180px] bg-white rounded-xl px-5 py-3 shadow text-center">
                <p className="text-xs text-gray-400">Monthly SIP</p>
                <p className="text-lg font-semibold text-[#294F7C]">
                  ₹ 24k
                </p>
              </div>
            </div>

            <button className="mt-6 w-full flex items-center justify-center gap-2 bg-[#CFE6F7] text-[#294F7C] py-2 rounded-full text-sm font-medium hover:bg-[#4A90E2] hover:text-white transition">
              Let&apos;s get your car
              <div className="bg-[#EAF4FB] p-1 rounded-full">
                <Image src={car} alt="" width={18} height={10} />
              </div>
            </button>
          </div>

          <div className="mt-10">
            <Image
              src={selectedImage}
              alt="car"
              width={403}
              height={173}
              // className="w-full max-w-xs md:max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}