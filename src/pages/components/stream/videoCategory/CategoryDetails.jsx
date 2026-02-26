import React, { useState } from "react";
import doviesFly from "../../../../assets/doviesFly.png";
import { GoSearch } from "react-icons/go";

export default function CategoryDetails() {
  const [searchKey, setSearchKey] = useState("");

  const clearSearch = () => {
    setSearchKey("");
  };

  return (
    <div className="">
      <div
        className="h-auto top-0 w-full z-0 px-8 py-4"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-start items-center gap-4 mt-4">
          <div className="text-white font-comfortaa font-bold text-[21px]">
            <img src={doviesFly} className="w-[77px] h-auto rounded-lg" />
          </div>
          <div className="text-white font-comfortaa font-bold text-[21px]">
            In Progress
          </div>
        </div>
      </div>
      <div className="px-8">
        <div
          className="bg-[#fff] rounded flex-row flex-wrap grid grid-cols-12 space-x-7 p-4 mt-4"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="md:col-span-6 col-span-12">
            <div
              className="text-[#2B335E] font-muli"
              style={{ fontSize: "14px", fontWeight: 400 }}
            >
              Search
            </div>

            {/* Relative wrapper for input + icon */}
            <div className="relative w-full  mt-1">
              <input
                type="text"
                placeholder=""
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="w-full py-2 text-base border-[#cacfe7] pl-5 pr-10 rounded 
              !shadow-none text-[#3B4781] placeholder:text-[#cacfe7] 
              [placeholder-font-weight:800] border-[1px] 
              focus:border-[#6967CE] focus-visible:outline-none"
              />

              {/* Search Icon Positioned Absolutely */}
              <GoSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6B6F80]" />
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mt-6 items-center md:col-span-6 col-span-12">
            <button>
              <div className="w-[120px] hover:brightness-110 transition-all duration-200 items-center bg-[#28AFD0]  text-white font-muli px-[22px] py-[11px] rounded text-[14px] cursor-pointer  font-semibold">
                <div>Search</div>
              </div>
            </button>

            <button onClick={() => clearSearch()}>
              <div className="w-[130px] hover:brightness-110 transition-all duration-200  items-center bg-[#464855]  text-white font-muli px-[22px] py-[11px] rounded text-[14px] cursor-pointer  font-semibold">
                <div>Clear Search</div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="text-center mt-20 text-[18.48px] font-comfortaa font-normal text-[#464855]">
        No Video Found.
      </div>
    </div>
  );
}
