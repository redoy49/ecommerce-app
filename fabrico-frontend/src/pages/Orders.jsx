import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Orders = () => {
  const { currency, products } = useContext(ShopContext);
  console.log(products);

  return (
    <div className="pt-16">
      <div className="text-2xl">
        <Title text1={"My "} text2={"Orders"} />
      </div>
      <div className="">
        {products.slice(1, 4).map((item, index) => (
          <div
            className="flex flex-col sm:flex-row py-4 border-t border-black/7 md:items-center md:justify-between text-gray-700"
            key={index}
          >
            <div className="flex items-start gap-6">
              <img className="w-16 sm:w-20" src={item.image[0]} alt="" />
              <div className="text-sm">
                <p className="text-base font-medium">{item.name}</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-700">
                  <p className="font-medium">
                    {currency}
                    {item.price}
                  </p>
                  <p>Quantity: {item.quantity || 2}</p>
                  <p>Size: {item.sizes[0]}</p>
                </div>
                <p className="mt-1">
                  Date: <span className="text-gray-400">Web Dec 03 2025</span>
                </p>
                <p className="mt-1">Payment: COD</p>
              </div>
            </div>

            <div className="md:w-1/2 flex justify-between">
              <div className="flex items-center gap-2">
                <p className="min-w-2 h-2 rounded-full bg-green-600"></p>
                <p className="text-base">Order Placed</p>
              </div>
              <button className="px-4 py-2 text-sm font-medium border rounded-sm border-black/6">
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
