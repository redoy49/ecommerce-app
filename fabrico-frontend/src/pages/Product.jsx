import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { ShopContext } from "../context/ShopContext";
import { IoIosStar } from "react-icons/io";
import { FaFacebookMessenger } from "react-icons/fa";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return products ? (
    <div className="pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product Data */}
      <div className="flex flex-col sm:flex-row gap-12 sm:gap-12">
        {/* Product Image */}
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto  sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData?.image?.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                src={item}
                key={index}
              />
            ))}
          </div>

          <div className="w-full sm:w-[80%]">
            <img className="w-full h-auto" src={image} />
          </div>
        </div>

        {/* Product Info */}

        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <IoIosStar className="text-orange-500 w-4" />
            <IoIosStar className="text-orange-500 w-4" />
            <IoIosStar className="text-orange-500 w-4" />
            <IoIosStar className="text-orange-500 w-4" />
            <IoIosStar className="text-gray-300 w-4" />
            <p className="pl-2">(50)</p>
          </div>
          <p className="text-xl font-medium mt-4">
            {currency}
            {productData.price}
          </p>
          <p className="text-gray-500 mt-4 w-4/5">{productData.description}</p>
          <div className="flex flex-col gap-4 my-6">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData?.sizes?.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  key={index}
                  className={`py-2 px-4 bg-gray-100 border ${
                    item === size ? "border-gray-400" : "border-gray-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-row gap-4 mt-6">
            <button
              onClick={() => addToCart(productData._id, size)}
              className="bg-gray-200 px-5 py-2.5 rounded-xs font-medium"
            >
              Add To Cart
            </button>
            <button className="flex items-center gap-1 bg-gray-800 text-white py-2.5 px-5 rounded-xs font-medium">
              <FaFacebookMessenger />
              Message
            </button>
          </div>
          <hr className="mt-8 border-gray-200 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>
      {/* Description and Review */}
      <div className="mt-20">
        <div className="flex">
          <b className="border border-gray-200 text-sm px-4 py-2">
            Descriotion
          </b>
          <p className="border border-gray-200 text-sm px-4 py-2">
            Reviews(122)
          </p>
        </div>
        <div className="flex flex-col gap-4 border border-gray-200 text-gray-500  text-sm px-6 py-6">
          <p>
            An e-commerce website is an online platform that facilitates the
            buying and selling of products or services over the internet. It
            serves as a virtual marketplace where businesses and individuals can
            showcase their products, interact with customers, and conduct
            transactions without the need for a physical presence. E-commerce
            websites have gained immense popularity due to their convenience,
            accessibility, and the global reach they offer.
          </p>
          <p>
            E-commerce websites typically display products or services along
            with detailed descriptions, images, prices, and any available
            variations (e.g., sizes, colors). Each product usually has its own
            dedicated page with relevant information.
          </p>
        </div>
      </div>

      {/* Display Related Products */}
      <RelatedProducts
        category={productData?.category}
        subCategory={productData?.subCategory}
      />
    </div>
  ) : (
    <div className="">Null</div>
  );
};

export default Product;
