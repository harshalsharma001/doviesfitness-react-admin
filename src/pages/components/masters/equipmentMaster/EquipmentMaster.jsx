import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import ModalEditExercise from "../../exercise/ModalEditExercise";
import { BiEdit } from "react-icons/bi";
import { handleFetchEquipmentData } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { formatDate } from "@/helper/dateFormatter";
import { SweetDelete } from "../../common/modal/SweetDelete";

export default function EquipmentMaster() {
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [formValues, setFormValues] = useState({
    name: "",
    status: "Active",
  });

  useEffect(() => {
    getEquipmentData();
  }, []);
  const allSelected =
    equipmentList.length > 0 && selectedRows.length === equipmentList.length;
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(equipmentList.map((r) => r.iEquipmentMasterId));
    } else {
      setSelectedRows([]);
    }
  };
  const handleSelectRow = (iEquipmentMasterId) => {
    setSelectedRows((prev) =>
      prev.includes(iEquipmentMasterId)
        ? prev.filter((item) => item !== iEquipmentMasterId)
        : [...prev, iEquipmentMasterId]
    );
  };
  const getEquipmentData = async () => {
    try {
      const response = await handleFetchEquipmentData();
      console.log("API Response:", response);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.settings?.data?.listing;
        console.log("Raw List:", rawList);
        setEquipmentList(rawList);
      }
    } catch (error) {}
  };
  const handleEditClick = () => {
    setEditModalData({
      show: true,
      key: "editEquipmentMaster",
    });
    setFormValues({
      name: item.equipmentName,
      status: item.status,
    });
  };

  const [editModalData, setEditModalData] = useState({
    show: false,
    key: null,
  });

  const handleConfirm = () => {
    alert("api call.");
  };

  const handleDeleteEquipment = () => {
    SweetDelete({
      title: "Are you sure?",
      text: "Your will not be able to recover this Guest",
      icon: "warning",
      onConfirm: handleConfirm,
    });
  };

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
          <button
            onClick={() =>
              setEditModalData({ show: true, key: "equipmentMaster" })
            }
          >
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
            onClick={handleDeleteEquipment}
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
        <table className="min-w-full text-left text-sm  border border-[#e3ebf3] border-collapse">
          <thead
            className="bg-[#2A2E30] text-[#F9FAFD] font-muli  "
            style={{ fontSize: "14px" }}
          >
            <tr className="divide-x divide-[#3c4244]">
              <th className="p-1 ">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="p-1">Equipment Master Name</th>
              <th className="p-1">Added Date</th>
              <th className="p-1">Modified Date</th>
              <th className="p-1">Status</th>
              <th className="p-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {equipmentList.map((item) => (
              <tr
                key={item.iEquipmentMasterId}
                className=" text-[#6B6F80] font-muli group divide-x divide-[#e3ebf3]"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                }}
              >
                <td className="!p-1">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(item.iEquipmentMasterId)}
                    onChange={() => handleSelectRow(item.iEquipmentMasterId)}
                  />
                </td>
                <td className="!p-1">{item.vEquipmentName}</td>
                <td className="p-1">{formatDate(item.dtAddedDate)}</td>
                <td className="p-1">{formatDate(item.dtModifiedDate)}</td>
                <td className="p-1">
                  <span
                    className={`${
                      item.eStatus == "Active"
                        ? "bg-[#5ED84F] "
                        : "bg-[#fa626b]"
                    } text-[#ffffff] p-1 rounded font-muli`}
                    style={{ fontSize: "11px" }}
                  >
                    {item.eStatus}
                  </span>
                </td>
                <td className="p-2 ">
                  <BiEdit
                    onClick={handleEditClick}
                    size={20}
                    className="text-[#6B6F80] opacity-0 group-hover:opacity-100"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <ModalEditExercise
          showModal={editModalData.show}
          setShowModal={(show) => setEditModalData({ ...editModalData, show })}
          editKey={editModalData.key}
        />
      </div>
    </div>
  );
}
