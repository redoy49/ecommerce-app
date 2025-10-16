import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { GoChevronDown, GoChevronRight } from "react-icons/go";
import ProductItem from "../components/ProductItem";
import Title from "../components/Title";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  useEffect(() => {
    let filtered = [...products];

     // Apply search filter
    if (search && showSearch) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply Category Filter
    if (category.length > 0) {
      filtered = filtered.filter((item) => category.includes(item.category));
    }

    // Apply Subcategory Filter
    if (subCategory.length > 0) {
      filtered = filtered.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    // Apply Sorting
    switch (sortType) {
      case "low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break; // Keep relevant order
    }

    setFilterProducts(filtered);
  }, [products, category, subCategory, sortType, search, showSearch]);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-10 pt-10">
      <div className="min-w-60">
        <h2
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer"
        >
          FILTER
          <span className="block sm:hidden">
            {showFilter ? (
              <GoChevronDown size={24} className="text-gray-400" />
            ) : (
              <GoChevronRight size={24} className="text-gray-400" />
            )}
          </span>
        </h2>

        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <h3 className="mb-3 text-sm font-medium">CATEGORIES</h3>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Men"}
                onChange={toggleCategory}
              />
              Men
            </div>
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Women"}
                onChange={toggleCategory}
              />
              Women
            </div>
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Kids"}
                onChange={toggleCategory}
              />
              Kids
            </div>
          </div>
        </div>

        {/* Subcategory */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <h3 className="mb-3 text-sm font-medium">TYPE</h3>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Topwear"}
                onChange={toggleSubCategory}
              />
              Topwear
            </div>
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Bottomwear"}
                onChange={toggleSubCategory}
              />
              Bottomwear
            </div>
            <div className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                name=""
                value={"Winterwear"}
                onChange={toggleSubCategory}
              />
              Winterwear
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL "} text2={" COLLECTIONS"} />
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border border-gray-300 outline-0 text-sm px-2"
          >
            <option value="relavent">Sort By: Relavent</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item) => (
            <ProductItem key={item._id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
