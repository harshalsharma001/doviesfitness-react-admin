import { Button } from "@/components/ui/button";
import React from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";

export default function EquipmentMaster() {
  const equipmentData = [
    {
      id: 1,
      name: "AB ROLLER",
      addedDate: "17 Oct, 2021",
      modifiedDate: "29 Feb, 2024",
      status: "Active",
    },
    {
      id: 2,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 3,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 4,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 5,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 6,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 7,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
    {
      id: 8,
      name: "ABDOMINAL BENCH",
      addedDate: "23 Nov, 2018",
      modifiedDate: "29 Nov, 2018",
      status: "Active",
    },
  ];
  return (
    <div className="mx-auto">
      {/* Header */}
      <div
        className="h-[120px] items-center md:flex lg:flex lg:p-8 md:p-8 sm:p-4 p-4 justify-between"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-[#ffffff] font-comfortaa lg:text-[21px] md:text-[21px] sm:text-[24px] "
          style={{ fontWeight: "700" }}
        >
          Equipment Master
        </div>
        <div className="justify-end flex ">
          <button onClick={() => setShowModal(true)}>
            <div className="flex justify-between items-center bg-[#6967ce]  text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
              <div>
                <FaPlus />
              </div>
              <div>Add Equipment Master</div>
            </div>
          </button>

          <Button
            className={` !px-6 !py-4  gap-2 md:ml-4 lg:ml-4 sm:ml-1
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                focus:shadow-none hover:bg-[#FA626B] font-comfortaa  rounded`}
            //   onClick={handleDelete}
          >
            Delete
            <AiOutlineDelete />
          </Button>
        </div>
      </div>

      <div
        className="bg-[#fff] rounded  p-5 -mt-8 mx-6 flex flex-col  overflow-x-auto "
        style={{
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <table className="min-w-full text-left text-sm border  border-collapse">
          <thead
            className="bg-[#2A2E30] text-[#F9FAFD] font-muli  "
            style={{ fontSize: "14px" }}
          >
            <tr>
              <th className="p-1 border-r border-[#E5E7EB]">
                <input type="checkbox" />
              </th>
              <th className="p-1">Equipment Master Name</th>
              <th className="p-1">Added Date</th>
              <th className="p-1">Modified Date</th>
              <th className="p-1">Status</th>
              <th className="p-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {equipmentData.map((item) => (
              <tr
                key={item.id}
                className=" text-[#6B6F80] font-muli "
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                <td className="p-1">
                  <input type="checkbox" />
                </td>
                <td className="p-1">{item.name}</td>
                <td className="p-1">{item.addedDate}</td>
                <td className="p-1">{item.modifiedDate}</td>
                <td className="p-1">
                  <span
                    className="bg-[#5ED84F] text-[#ffffff] p-1 rounded font-muli"
                    style={{ fontSize: "11px" }}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-3">
                  <button className=" hover:underline text-lg"></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
