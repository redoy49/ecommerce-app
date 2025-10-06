import React from "react";
import { ShopContext } from "./ShopContext";
import { products } from "../assets/assets";

const ShopContextProvider = ({ children }) => {
  const currency = "$";
  const delivery_fee = 10;

  return (
    <ShopContext.Provider value={{ products, currency, delivery_fee }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
