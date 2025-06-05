import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import TagModal from "./TagModal";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteTagMasters, getTagMasters } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { formatDate } from "@/helper/dateFormatter";
import Pagination from "../../common/pagination/Pagination";
import toastr from "toastr";

export default function Tags() {
  const [tagModal, setTagModal] = useState({ show: false, isEdit: false });
  const [selectedRows, setSelectedRows] = useState([]);
  const [tagData, setTagData] = useState([]);
  const [limit] = useState(15);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const allSelected =
    tagData.length > 0 && selectedRows.length === tagData.length;

  useEffect(() => {
    TagMasters();
  }, [offset]);

  const TagMasters = async () => {
    let params = { limit, offset };

    try {
      const response = await getTagMasters(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.tagList;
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
      setSelectedRows(tagData.map((r) => r.iTagMasterId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iTagMasterId) => {
    setSelectedRows((prev) =>
      prev.includes(iTagMasterId)
        ? prev.filter((item) => item !== iTagMasterId)
        : [...prev, iTagMasterId]
    );
  };

  const handleAddTag = () => {
    setTagModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditTag = (item) => {
    setTagModal((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleConfirm = async () => {
    const selectedTags = selectedRows.join(",");
    const postData = new FormData();
    postData.append("id", selectedTags);

    try {
      const response = await deleteTagMasters(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        TagMasters();
      }
    } catch (error) {}
  };

  const handleDeleteTag = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one tag");
      return;
    }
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
        className="h-auto top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center mb-4">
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
                  <th className="px-1 py-2">Tag Master Name</th>
                  <th className="px-1 py-2">Added Date</th>
                  <th className="px-1 py-2">Modified Date</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {tagData.map((item, ind) => (
                  <tr
                    key={item.iTagMasterId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.iTagMasterId)}
                        onChange={() => handleSelectRow(item.iTagMasterId)}
                      />
                    </td>
                    <td className="p-1">{item.vTagName}</td>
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

      <TagModal
        tagModal={tagModal}
        setTagModal={setTagModal}
        tagMasters={TagMasters}
      />
    </>
  );
}
