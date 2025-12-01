import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-20 text-sm max-w-[1500px] mx-auto">
        <div>
          <img className="mb-5 w-32" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">Company</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">About us</a>
            </li>
            <li>
              <a href="">Delivery</a>
            </li>
            <li>
              <a href="">Privacy policy</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">Get in touch</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              <a href="">+1-000-000-0000</a>
            </li>
            <li>
              <a href="">greatstackdev@gmail.com</a>
            </li>
            <li>
              <a href="">Instragram</a>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <hr className="border-t border-gray-200" />
        <p className="py-5 text-sm text-center text-gray-600">
          Copyright 2024@ greatstack.dev - All Right Reserved.
        </p>
      </div>
    </>
  );
};

export default Footer;
