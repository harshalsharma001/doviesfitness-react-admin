import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteMediaTitle, getMediaTitle } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import Pagination from "../../common/pagination/Pagination";
import toastr from "toastr";
import MediaModal from "./MediaModal";

export default function MediaTitle() {
  const [modalStatus, setModalStatus] = useState({
    show: false,
    isEdit: false,
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [titleData, setTitleData] = useState([]);

  const [limit] = useState(15);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const allSelected =
    titleData.length > 0 && selectedRows.length === titleData.length;

  useEffect(() => {
    fetchMediaTitle();
  }, [offset]);

  const fetchMediaTitle = async () => {
    let params = { limit, offset };

    try {
      const response = await getMediaTitle(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.listing;
        setTitleData(responseData);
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
      setSelectedRows(titleData.map((r) => r.iStreamMediaTitleId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iStreamMediaTitleId) => {
    setSelectedRows((prev) =>
      prev.includes(iStreamMediaTitleId)
        ? prev.filter((item) => item !== iStreamMediaTitleId)
        : [...prev, iStreamMediaTitleId]
    );
  };

  const handleAdd = () => {
    setModalStatus((pre) => ({ ...pre, show: true }));
  };

  const handleEditTitle = (item) => {
    setModalStatus((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleConfirm = async () => {
    const selectedIds = selectedRows.join(",");
    const postData = new FormData();
    postData.append("title_id", selectedIds);
    postData.append("default_title_id", selectedRows[0]);

    try {
      const response = await deleteMediaTitle(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        if (offset == 0) {
          fetchMediaTitle();
        } else {
          setOffset(0);
        }
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteTitle = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one media title");
      return;
    }
    SweetDelete({
      title: "Delete Title",
      text: "Are you sure want to Delete?",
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
            Other Media Title
          </div>

          <div className="flex flex-wrap justify-start items-center gap-2">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-muli font-semibold"
              onClick={() => handleAdd()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Other Media Title</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end font-muli"
                onClick={handleDeleteTitle}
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
            <table className="w-full min-w-max text-left text-sm border border-collapse border-[#626e82] tableCommonBorder">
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
                  <th className="px-1 py-2">Title Name</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                <td className="p-1"></td>
                <td className="p-1 text-[#6B6F80] font-muli">MediaTitle</td>
                <td className="p-1"></td>
                {titleData.map((item, ind) => (
                  <tr
                    key={item.iStreamMediaTitleId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(
                          item.iStreamMediaTitleId
                        )}
                        onChange={() =>
                          handleSelectRow(item.iStreamMediaTitleId)
                        }
                      />
                    </td>
                    <td className="p-1">{item.vStreamMediaTitle}</td>

                    <td className="px-4 py-2">
                      <div className="flex gap-4">
                        <button
                          className=""
                          onClick={() => handleEditTitle(item)}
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

      <MediaModal
        modalStatus={modalStatus}
        setModalStatus={setModalStatus}
        fetchMediaTitle={fetchMediaTitle}
      />
    </>
  );
}
