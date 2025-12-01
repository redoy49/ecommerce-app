import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router";

const ProductItem = ({ item }) => {
  const { image, name, price } = item;
  const { currency } = useContext(ShopContext);

  return (
    <>
      <Link to={`/product/${item._id}`} className="text-gray-700 cursor-pointer">
        <div>
          <img src={image[0]} alt={name} />
        </div>
        <p className="pt-3 pb-1 text-sm lg:text-base">{name}</p>
        <p className="text-sm lg:text-base font-medium">
          {currency}{price}
        </p>
      </Link>
    </>
  );
};

export default ProductItem;
