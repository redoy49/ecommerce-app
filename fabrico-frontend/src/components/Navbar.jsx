import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router";
import { FiUser } from "react-icons/fi";
import { TbSearch } from "react-icons/tb";
import { IoBagHandleOutline } from "react-icons/io5";
import { RiMenu3Line } from "react-icons/ri";
import { IoChevronBackOutline } from "react-icons/io5";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);

  return (
    <header className="w-full flex justify-center bg-white border-b border-black/6">
      <nav className="flex justify-between items-center w-full max-w-[1500px] h-16">
        {/* Left side */}
        <div>
          <Link to="/">
            <img className="h-8 w-36" src={assets.logo} alt="" />
          </Link>
        </div>

        {/* Center */}
        <ul className="hidden sm:flex items-center gap-8">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/collection">Collection</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>

        {/* Right */}
        <div className="flex gap-6">
          <TbSearch
            onClick={() => setShowSearch((prev) => !prev)}
            size={24}
            className="text-slate-600 cursor-pointer"
          />
          <div className="group relative">
            <Link to="/login">
              <FiUser size={24} className="text-slate-600" />
            </Link>
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-6">
              <ul className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-50 text-gray-500 rounded">
                <li className="hover:text-black cursor-pointer">
                  <a href="">Profile</a>
                </li>
                <li className="hover:text-black cursor-pointer ">
                  <a href="">Orders</a>
                </li>
                <li className="hover:text-black cursor-pointer ">
                  <a href="">Logout</a>
                </li>
              </ul>
            </div>
          </div>
          <Link className="relative" to="/cart">
            <IoBagHandleOutline size={24} className="text-slate-600" />
            <p className="absolute right-[-6px] bottom-[-6px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[9px]">
              {getCartCount()}
            </p>
          </Link>
          <RiMenu3Line
            onClick={() => {
              setVisible(true);
            }}
            size={24}
            className="text-slate-600 sm:hidden"
          />
        </div>

        {/* Sidebar menu for small screens */}
        <div
          className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
            visible ? "w-full" : "w-0"
          }`}
        >
          <div className="flex flex-col text-gray-600">
            <div
              className="flex items-center gap-4 p-3 cursor-pointer"
              onClick={() => {
                setVisible(false);
              }}
            >
              <IoChevronBackOutline size={24} className="text-slate-500" />
              Back
            </div>

            <ul className=" flex flex-col">
              <li
                onClick={() => setVisible(false)}
                className="py-2 pl-8 hover:bg-slate-100"
              >
                <NavLink to="/">Home</NavLink>
              </li>
              <li
                onClick={() => setVisible(false)}
                className="py-2 pl-8 hover:bg-slate-100"
              >
                <NavLink to="/collection">Collection</NavLink>
              </li>
              <li
                onClick={() => setVisible(false)}
                className="py-2 pl-8 hover:bg-slate-100"
              >
                <NavLink to="/about">About</NavLink>
              </li>
              <li
                onClick={() => setVisible(false)}
                className="py-2 pl-8 hover:bg-slate-100"
              >
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
