import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteOtherPdf, getOtherPdfList } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import Pagination from "../../common/pagination/Pagination";
import toastr from "toastr";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";

export default function OtherPdf() {
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState([]);
  const [pdfData, setPdfData] = useState([]);
  const [limit] = useState(15);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const allSelected =
    pdfData.length > 0 && selectedRows.length === pdfData.length;

  useEffect(() => {
    fetchOtherPdfList();
  }, [offset]);

  const fetchOtherPdfList = async () => {
    let params = { limit, offset };

    try {
      const response = await getOtherPdfList(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data;
        setPdfData(responseData);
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
      setSelectedRows(pdfData.map((r) => r.iStreamPdfId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iStreamPdfId) => {
    setSelectedRows((prev) =>
      prev.includes(iStreamPdfId)
        ? prev.filter((item) => item !== iStreamPdfId)
        : [...prev, iStreamPdfId]
    );
  };

  const handleConfirm = async () => {
    const selectedIds = selectedRows.join(",");
    const postData = new FormData();
    postData.append("pdf_ids", selectedIds);

    try {
      const response = await deleteOtherPdf(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        fetchOtherPdfList();
      }
    } catch (error) {}
  };

  const handleDeletePdf = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one pdf");
      return;
    }
    SweetDelete({
      title: "Delete PDF",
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
            Other PDF
          </div>

          <div className="flex flex-wrap justify-start items-center gap-2">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-muli font-semibold"
              onClick={() => navigate(ROUTES.STREAM_ADD_PDF)}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add New PDF</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end font-muli"
                onClick={handleDeletePdf}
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
                {pdfData.map((item, ind) => (
                  <tr
                    key={item.iStreamPdfId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.iStreamPdfId)}
                        onChange={() => handleSelectRow(item.iStreamPdfId)}
                      />
                    </td>
                    <td className="p-1">{item.vPdfName}</td>

                    <td className="px-4 py-2">
                      <div className="flex gap-4">
                        <button
                          className=""
                          onClick={() =>
                            navigate(ROUTES.STREAM_ADD_PDF, {
                              state: item,
                            })
                          }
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
    </>
  );
}
