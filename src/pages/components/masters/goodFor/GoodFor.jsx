import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { AiOutlineDelete } from "react-icons/ai";
import { SETTINGS } from "@/utils/statusCodes";
import { formatDate } from "@/helper/dateFormatter";
import Pagination from "../../common/pagination/Pagination";
import GoodForModal from "./GoodForModal";
import { deleteGoodForMasters, getGoodForMasters } from "@/services/APIClient";
import toastr from "toastr";

export default function GoodFor() {
  const [goodForModal, setGoodForModal] = useState({
    show: false,
    isEdit: false,
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [goodForData, setGoodForData] = useState([]);
  const [limit] = useState(15);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const allSelected =
    goodForData.length > 0 && selectedRows.length === goodForData.length;

  useEffect(() => {
    fetchGoodForData();
  }, [offset]);

  const fetchGoodForData = async () => {
    let params = { limit, offset };

    try {
      const response = await getGoodForMasters(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.goodForList;
        setGoodForData(responseData);
        setTotalRecords(response?.settings?.totalRecords);
      }
    } catch (error) {}
  };

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
    setSelectedRows([]);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(goodForData.map((r) => r.iGoogforMasterId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iGoogforMasterId) => {
    setSelectedRows((prev) =>
      prev.includes(iGoogforMasterId)
        ? prev.filter((item) => item !== iGoogforMasterId)
        : [...prev, iGoogforMasterId]
    );
  };

  const handleAddGoodFor = () => {
    setGoodForModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditGoodFor = (item) => {
    setGoodForModal((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleConfirm = async () => {
    const selectedGoodFor = selectedRows.join(",");
    const postData = new FormData();
    postData.append("id", selectedGoodFor);

    try {
      const response = await deleteGoodForMasters(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        fetchGoodForData();
      }
    } catch (error) {}
  };

  const handleDeleteGoodFor = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one goodfor master");
      return;
    }

    SweetDelete({
      title: "Delete Goodfor Master",
      text: "Are you sure Delete?",
      icon: "warning",
      onConfirm: handleConfirm,
    });
  };

  return (
    <>
      <div
        className="h-auto top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center mb-4">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            Goodfor Master
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              onClick={() => handleAddGoodFor()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Goodfor Master</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                onClick={handleDeleteGoodFor}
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
            <table className="w-full min-w-max text-left text-sm border border-collapse table-auto border-[#626e82] border-b-transparent tableCommon">
              <thead
                className="bg-[#2A2E30] text-[#F9FAFD] font-muli border border-[#626e82]"
                style={{ fontSize: "14px" }}
              >
                <tr>
                  <th className="pr-0.5 pl-1">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-1 py-2">Goodfor Master Name</th>
                  <th className="px-1 py-2">Added Date</th>
                  <th className="px-1 py-2">Modified Date</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {goodForData.map((item, ind) => (
                  <tr
                    key={item.iGoogforMasterId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.iGoogforMasterId)}
                        onChange={() => handleSelectRow(item.iGoogforMasterId)}
                      />
                    </td>
                    <td className="p-1">{item.vDisplayName}</td>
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
                        {item.eStatus || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          className=""
                          onClick={() => handleEditGoodFor(item)}
                        >
                          <BiEdit size={20} />
                        </button>
                      </div>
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

      <GoodForModal
        goodForModal={goodForModal}
        setGoodForModal={setGoodForModal}
        fetchGoodForData={fetchGoodForData}
      />
    </>
  );
}
