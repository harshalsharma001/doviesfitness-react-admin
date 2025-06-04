import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import toastr from "toastr";
import {
  deleteEquipmentMaster,
  handleFetchEquipmentData,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { formatDate } from "@/helper/dateFormatter";
import { SweetDelete } from "../../common/modal/SweetDelete";
import Pagination from "../../common/pagination/Pagination";
import EquipMentModal from "./EquipmentMasterModal";
export default function EquipmentMaster() {
  const [equipmentModal, setEquipmentModal] = useState({
    show: false,
    isEdit: false,
  });
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  console.log("totalRecords", totalRecords);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  useEffect(() => {
    getEquipmentData();
  }, [offset]);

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

  //Get equipmentMaster
  const getEquipmentData = async () => {
    let data = { limit, offset };
    try {
      const response = await handleFetchEquipmentData(data);
      console.log("API Response:", response);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.settings?.data?.listing;
        console.log("Raw List:", rawList);
        setEquipmentList(rawList);
        setTotalRecords(response?.data?.totalRecords);
      }
    } catch (error) {}
  };

  const handleAddEquipment = () => {
    setEquipmentModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditEquipment = (item) => {
    setEquipmentModal((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleDeleteEquipment = () => {
    if (selectedRows.length === 0) {
      toastr.warning("Please select at least one equipment to delete.");
      return;
    }
    SweetDelete({
      title: "Delete Equipment Master",
      text: "Are you sure you want to delete this equipment?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(),
    });
  };

  //Delete equipment master
  const handleConfirmDelete = async () => {
    const selectedIds = selectedRows.join(",");

    const formaData = new FormData();
    formaData.append("id", selectedIds);

    try {
      const response = await deleteEquipmentMaster(formaData);
      console.log(response, "response");

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        getEquipmentData();
      } else {
        toastr.error("Error", response?.settings?.message);
      }
    } catch (error) {
      toastr.error("Error", "Failed to delete equipment.");
    }
  };

  return (
    <>
      {/* Header */}

      <div
        className="h-auto top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center mb-4">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            Equipment Master
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              onClick={() => handleAddEquipment()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Equipment Master</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                onClick={() => handleDeleteEquipment()}
              >
                <AiOutlineDelete size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 -mt-8">
        <div
          className="bg-white rounded p-6 flex flex-col shadow"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-max text-left text-sm border border-collapse border-[#626e82] border-b-transparent tableCommon">
              <thead
                className="bg-[#2A2E30] text-[#F9FAFD] font-muli border border-[#626e82] "
                style={{ fontSize: "14px" }}
              >
                <tr className="divide-x divide-[#3c4244]">
                  <th className="pr-0.5 pl-1 ">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-1 py-2">Equipment Master Name</th>
                  <th className="px-1 py-2">Added Date</th>
                  <th className="px-1 py-2">Modified Date</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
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
                        onChange={() =>
                          handleSelectRow(item.iEquipmentMasterId)
                        }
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
                        onClick={() => handleEditEquipment(item)}
                        size={20}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            totalRecords={totalRecords}
            limit={limit}
            offset={offset}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
      <EquipMentModal
        equipmentModal={equipmentModal}
        setEquipmentModal={setEquipmentModal}
        getEquipmentData={getEquipmentData}
      />
    </>
  );
}
