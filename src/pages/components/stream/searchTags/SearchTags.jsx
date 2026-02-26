import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteSearchTags, getSearchTags } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import Pagination from "../../common/pagination/Pagination";
import toastr from "toastr";
import TagsModal from "./TagsModal";

export default function SearchTags() {
  const [modalStatus, setModalStatus] = useState({
    show: false,
    isEdit: false,
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [tagData, setTagData] = useState([]);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const allSelected =
    tagData.length > 0 && selectedRows.length === tagData.length;

  useEffect(() => {
    fetchSearchTags();
  }, [offset]);

  const fetchSearchTags = async () => {
    let params = { limit, offset };

    try {
      const response = await getSearchTags(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.listing;
        setTagData(responseData);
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
      setSelectedRows(tagData.map((r) => r.iStreamTagId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iStreamTagId) => {
    setSelectedRows((prev) =>
      prev.includes(iStreamTagId)
        ? prev.filter((item) => item !== iStreamTagId)
        : [...prev, iStreamTagId]
    );
  };

  const handleAddTag = () => {
    setModalStatus((pre) => ({ ...pre, show: true }));
  };

  const handleEditTag = (item) => {
    setModalStatus((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleConfirm = async () => {
    const selectedTags = selectedRows.join(",");
    const postData = new FormData();
    postData.append("tag_id", selectedTags);

    try {
      const response = await deleteSearchTags(postData);
      if (response?.setting?.success == SETTINGS.ONE) {
        toastr.success(response?.setting?.message);
        setSelectedRows([]);
        fetchSearchTags();
      } else {
        toastr.error(response?.setting?.message);
      }
    } catch (error) {}
  };

  const handleDeleteTag = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one tag");
      return;
    }
    SweetDelete({
      title: "Delete Search Tags",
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
            Search Tags
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              onClick={() => handleAddTag()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Search Tags</div>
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
          className="bg-white rounded p-6 flex flex-col shadow"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-max text-left text-sm border border-collapse border-[#626e82] border-b-transparent tableCommon">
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
                  <th className="px-1 py-2">Tag Name</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {tagData.map((item, ind) => (
                  <tr
                    key={item.iStreamTagId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.iStreamTagId)}
                        onChange={() => handleSelectRow(item.iStreamTagId)}
                      />
                    </td>
                    <td className="p-1">{item.vStreamTagName}</td>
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
                          onClick={() => handleEditTag(item)}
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

      <TagsModal
        modalStatus={modalStatus}
        setModalStatus={setModalStatus}
        fetchSearchTags={fetchSearchTags}
      />
    </>
  );
}
