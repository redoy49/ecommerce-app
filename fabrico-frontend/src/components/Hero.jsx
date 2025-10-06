import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row pt-1">
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="w-full flex flex-col text-[#414141]">
          <p className="font-medium text-sm md:text-base ">OUR BEST SELLER</p>
          <h1 className="text-3xl sm:py-3 lg:text-5xl font-bold leading-relaxed">
            Latest Arrivals
          </h1>
          <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
        </div>
      </div>
      <div className="w-full sm:w-1/2">
        <img src={assets.hero_img} alt="" />
      </div>
    </div>
  );
};

export default Hero;
