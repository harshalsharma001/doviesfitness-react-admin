import React, { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import TagModal from "./TagModal";
import { AiOutlineDelete } from "react-icons/ai";

export default function Tags() {
  const [tagModal, setTagModal] = useState({ show: false, isEdit: false });
  const records = [
    {
      name: "BASIC",
      startDate: "25 Nov, 2018",
      endDate: "12 Nov, 2024",
      status: "Inactive",
    },
    {
      name: "COMBINATION",
      startDate: "24 Nov, 2018",
      endDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      name: "COMBO",
      startDate: "24 Nov, 2018",
      endDate: "26 Mar, 2019",
      status: "Inactive",
    },
    {
      name: "EASY",
      startDate: "23 Nov, 2018",
      endDate: "26 Mar, 2019",
      status: "Inactive",
    },
  ];

  const handleAddTag = () => {
    setTagModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditTag = () => {
    setTagModal((pre) => ({ ...pre, show: true, isEdit: true }));
  };

  const handleConfirm = () => {
    alert("api call.");
  };

  const handleDeleteTag = () => {
    SweetDelete({
      title: "Delete Tag Master",
      text: "Are you sure Delete?",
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
        <div className="flex justify-between items-center">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            Tag Master
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              onClick={() => handleAddTag()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Tag Master</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                onClick={handleDeleteTag}
              >
                <AiOutlineDelete size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 -mt-8">
        <div
          className="bg-white rounded p-6 flex flex-col overflow-x-auto shadow"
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
                <th className="pr-0.5 pl-1">
                  <input type="checkbox" />
                </th>
                <th className="px-1 py-2">Tag Master Name</th>
                <th className="px-1 py-2">Added Date</th>
                <th className="px-1 py-2">Modified Date</th>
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
                  <td className="p-1">
                    <input type="checkbox" />
                  </td>
                  <td className="p-1">{item.name}</td>
                  <td className="p-1">{item.startDate}</td>
                  <td className="p-1">{item.endDate}</td>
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
                      <button className="" onClick={() => handleEditTag()}>
                        <BiEdit size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TagModal tagModal={tagModal} setTagModal={setTagModal} />
    </>
  );
}
