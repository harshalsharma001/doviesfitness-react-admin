import React from "react";
import { FaPlus } from "react-icons/fa6";

export default function NewsFeed() {
  return (
    <>
      <div
        className="h-[120px] flex justify-between gap-4 items-center top-0 w-full z-0 p-6"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="text-white text-[21px] font-comfortaa font-bold">
          News Feed
        </div>
        <div className="flex justify-between items-center bg-[#6967ce] text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
          <div>
            <FaPlus />
          </div>
          <div>Add News</div>
        </div>
      </div>
    </>
  );
}
