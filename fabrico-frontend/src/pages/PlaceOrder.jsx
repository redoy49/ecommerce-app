import React, { useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");

  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]">
      <div className="flex flex-col gap-4 w-full sm:max-w-[500px]">
        <div className="text-2xl">
          <Title text1={"Delivery "} text2={"Information"} />
        </div>
        <div className="flex gap-3">
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="text"
            placeholder="First Name"
          />
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="text"
            placeholder="Last Name"
          />
        </div>
        <input
          className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
          type="email"
          placeholder="Email Address"
        />
        <input
          className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
          type="text"
          placeholder="Street"
        />
        <div className="flex gap-3">
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="text"
            placeholder="City"
          />
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="text"
            placeholder="State"
          />
        </div>
        <div className="flex gap-3">
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="number"
            placeholder="Zipcode"
          />
          <input
            className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          className="border border-black/6 outline-0 px-3.5 py-1.5 rounded-xs"
          type="number"
          placeholder="Phone"
        />
      </div>

      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12 text-2xl">
          <Title text1={"Payment "} text2={"Method"} />
          <div className="flex flex-col sm:flex-row gap-3">
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center gap-2 border  border-black/8 py-2 px-3"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-black/20 rounded-full ${
                  method === "stripe" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-5 mx-4" src={assets.stripe_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center gap-2 border  border-black/8 py-2 px-3"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-black/20 rounded-full ${
                  method === "razorpay" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-5 mx-4" src={assets.razorpay_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-2 border border-black/8 py-2 px-3"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-black/20 rounded-full ${
                  method === "cod" ? "bg-green-400" : ""
                }`}
              ></p>
              <p className="text-base text-gray-500 font-medium  mx-4">
                Cash on Delivery
              </p>
            </div>
          </div>
        </div>

        <div className="w-full text-end mt-8">
          <button
            onClick={() => navigate("/orders")}
            className="bg-gray-800 px-9 py-3 text-white text-base cursor-pointer"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
