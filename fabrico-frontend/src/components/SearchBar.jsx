import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { TbSearch } from "react-icons/tb";
import { RxCross2 } from "react-icons/rx";
import { useLocation } from "react-router";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  const [visible, setVisible] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location, showSearch]);

  return showSearch && visible ? (
    <div className="border flex items-center justify-center border-slate-200 text-center">
      <div className="inline-flex items-center justify-center border border-gray-300 px-5 py-2 my-5 mx-3 rounded-full w-3/4 xl:w-1/2 ">
        <input
          className="flex-1 outline-none bg-inherit rounded-full text-sm"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products"
        />
        <TbSearch size={24} className="text-slate-500 cursor-pointer" />
      </div>
      <RxCross2
        onClick={() => setShowSearch(!showSearch)}
        size={24}
        className="text-slate-500 cursor-pointer"
      />
    </div>
  ) : null;
};

export default SearchBar;
