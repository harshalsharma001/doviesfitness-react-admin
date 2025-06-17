import React, { useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { IoIosArrowDown } from "react-icons/io";

export default function Users() {
  const [searchKey, setSearchKey] = useState("");

  return (
    <div className="">
      <div
        className="h-auto top-0 w-full z-0 px-8 py-4 pb-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center gap-4 mt-4">
          <div className="text-white font-comfortaa font-bold text-[21px]">
            Users
          </div>

          <div className="flex gap-5">
            <div className="text-white font-comfortaa font-bold">
              <Popover>
                <PopoverTrigger asChild className="cursor-pointer">
                  <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli">
                    <div>Export CSV</div>
                    <div>
                      <IoIosArrowDown size={14} />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  side="bottom"
                  className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                >
                  {/* <div className="flex flex-col font-normal text-[12px] font-comfortaa">
                    <div className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]">
                      <div>Copy url</div>
                    </div>
                  </div> */}
                </PopoverContent>
              </Popover>
            </div>
            <div className="text-white font-comfortaa font-bold">
              <Popover>
                <PopoverTrigger asChild className="cursor-pointer">
                  <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli">
                    <div>Export Web Subscription</div>
                    <div>
                      <IoIosArrowDown size={14} />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  side="bottom"
                  className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                >
                  {/* <div className="flex flex-col font-normal text-[12px] font-comfortaa">
                    <div className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]">
                      <div>Copy url</div>
                    </div>
                  </div> */}
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 -mt-8">
        <div
          className="bg-[#fff] rounded flex-row justify-between items-center flex-wrap grid grid-cols-12 space-x-7 p-4 mt-4 w-full"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="md:col-span-7 col-span-12 flex items-center gap-4">
            <div className="mt-1 flex gap-1">
              <input
                type="text"
                placeholder="Search"
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="max-w-[150px] py-2 text-base border-[#cacfe7] pl-5 pr-5 rounded 
              !shadow-none text-[#3B4781] placeholder:text-[#bdc2da] 
              [placeholder-font-weight:400] placeholder:text-[14px] border-[1px] 
              focus:border-[#6967CE] focus-visible:outline-none"
              />
              <input
                type="text"
                placeholder="Search By Username"
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="max-w-[150px] py-2 text-base border-[#cacfe7] pl-5 pr-5 rounded 
              !shadow-none text-[#3B4781] placeholder:text-[#bdc2da] 
              [placeholder-font-weight:400] placeholder:text-[14px] border-[1px] 
              focus:border-[#6967CE] focus-visible:outline-none"
              />
            </div>
            <div>
              <div className="text-white font-comfortaa font-bold">
                <Popover>
                  <PopoverTrigger asChild className="cursor-pointer">
                    <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli min-w-max">
                      <div>All Users</div>
                      <div>
                        <IoIosArrowDown size={14} />
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="bottom"
                    className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                  >
                    {/* <div className="flex flex-col font-normal text-[12px] font-comfortaa">
                      <div className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]">
                        <div>Copy url</div>
                      </div>
                    </div> */}
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div>
              <div className="text-white font-comfortaa font-bold">
                <Popover>
                  <PopoverTrigger asChild className="cursor-pointer">
                    <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli min-w-max">
                      <div>Web Subscription</div>
                      <div>
                        <IoIosArrowDown size={14} />
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="bottom"
                    className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                  >
                    {/* <div className="flex flex-col font-normal text-[12px] font-comfortaa">
                      <div className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]">
                        <div>Copy url</div>
                      </div>
                    </div> */}
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-end md:col-span-5 col-span-12">
            <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli">
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add User</div>
            </div>

            <div>
              <button className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm h-10.5 font-semibold justify-end">
                <AiOutlineDelete size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="text-center mt-14 text-[18.48px] font-comfortaa font-normal text-[#464855]">
        No Users Found.
      </div> */}
    </div>
  );
}
