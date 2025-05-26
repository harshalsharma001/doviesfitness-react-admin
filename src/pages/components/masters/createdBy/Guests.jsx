import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { FaPlus } from "react-icons/fa6";
import doviesFly from "../../../../assets/doviesFly.png";
import { BiEdit } from "react-icons/bi";
import { RiDeleteBinLine } from "react-icons/ri";
import GuestModal from "./GuestModal";
import { SweetDelete } from "../../common/modal/SweetDelete";

export default function Guests() {
  const [guestModal, setGuestModal] = useState({ show: false, isEdit: false });
  const records = [
    {
      id: 1,
      name: "Doviesfitness",
      date: "19 Apr, 2024",
      status: "Active",
    },
    {
      id: 2,
      name: "mindiii",
      date: "29 Feb, 2024",
      status: "Active",
    },
    {
      id: 3,
      name: "MIX MAX TEAM",
      date: "05 Feb, 2024",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Dovies",
      date: "11 Aug, 2023",
      status: "Active",
    },
    {
      id: 5,
      name: "3fitstyle",
      date: "10 Aug, 2023",
      status: "Active",
    },
  ];

  const handleAddGuests = () => {
    setGuestModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditGuest = () => {
    setGuestModal((pre) => ({ ...pre, show: true, isEdit: true }));
  };

  const handleConfirm = () => {
    alert("api call.");
  };

  const handleDeleteGuest = () => {
    SweetDelete({
      title: "Are you sure?",
      text: "Your will not be able to recover this Guest",
      icon: "warning",
      onConfirm: handleConfirm,
    });
  };

  return (
    <>
      <div
        className="h-[120px] top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex justify-start items-center">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            Guests
          </div>
        </div>
      </div>
      <div className="px-8 -mt-8">
        <div className="w-full rounded bg-white cursor-pointer flex flex-wrap justify-start items-center shadow p-5 gap-3">
          <div>
            <Input
              id="workoutname"
              type="text"
              placeholder="Guests Name"
              className="py-5 text-base border-[#cacfe7] rounded !shadow-none
                           text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none w-[230px]"
            />
          </div>

          <div
            className="bg-[#6967CE] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
            onClick={() => handleAddGuests()}
          >
            <div>
              <FaPlus />
            </div>
            <div>Create New</div>
          </div>
        </div>

        <div
          className="bg-white rounded p-6 flex flex-col overflow-x-auto mt-6 shadow"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <table className="min-w-full text-left text-sm border border-collapse table-auto border-[#626e82] border-b-transparent tableCommon">
            <thead
              className="bg-[#2A2E30] text-[#F9FAFD] font-muli border border-[#626e82]"
              style={{ fontSize: "14px" }}
            >
              <tr>
                <th className="pr-0.5 pl-1">#</th>
                <th className="px-1 py-2">Image</th>
                <th className="px-1 py-2">Full Name</th>
                <th className="px-1 py-2">Added Date</th>
                <th className="px-1 py-2">Status</th>
                <th className="px-1 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item, ind) => (
                <tr
                  key={item.id}
                  className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                  style={{ fontSize: "14px", fontWeight: 400 }}
                >
                  <td className="p-1">{ind + 1}</td>
                  <td className="p-1">
                    <img
                      src={doviesFly}
                      className="h-auto w-[60px] p-1 border border-[#626e82] rounded"
                    />
                  </td>
                  <td className="p-1">{item.name}</td>
                  <td className="p-1">{item.date}</td>
                  <td className="p-1">
                    <span
                      className={`${
                        item.status == "Active"
                          ? "bg-[#5ED84F] "
                          : "bg-[#fa626b]"
                      } text-[#ffffff] p-1 rounded font-muli`}
                      style={{ fontSize: "11px" }}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button className="" onClick={() => handleEditGuest()}>
                        <BiEdit size={20} />
                      </button>
                      <button className="" onClick={() => handleDeleteGuest()}>
                        <RiDeleteBinLine size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <GuestModal guestModal={guestModal} setGuestModal={setGuestModal} />
    </>
  );
}
