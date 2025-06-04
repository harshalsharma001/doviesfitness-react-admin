import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { FaPlus } from "react-icons/fa6";
import { BiEdit } from "react-icons/bi";
import { RiDeleteBinLine } from "react-icons/ri";
import GuestModal from "./GuestModal";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { deleteGuestMasters, getGuestMasters } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { formatDate } from "@/helper/dateFormatter";
import Pagination from "../../common/pagination/Pagination";
import { cleanInputSpaces } from "@/utils/constants";
import useDebounce from "../../common/debounce/useDebounce";
import toastr from "toastr";

export default function Guests() {
  const [guestModal, setGuestModal] = useState({ show: false, isEdit: false });
  const [guestData, setGuestData] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const debouncedInput = useDebounce(searchKey, 500);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  useEffect(() => {
    guestMasters();
  }, [offset, debouncedInput]);

  useEffect(() => {
    setOffset(0);
  }, [debouncedInput]);

  const guestMasters = async () => {
    let params = { limit, offset, search: debouncedInput };
    try {
      var response = await getGuestMasters(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.guestlist;
        setGuestData(responseData);
        setTotalRecords(response?.settings?.totalRecords);
      }
    } catch (error) {}
  };

  const handleAddGuests = () => {
    setGuestModal((pre) => ({ ...pre, show: true }));
  };

  const handleEditGuest = (item) => {
    setGuestModal((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleConfirm = async (id) => {
    const postData = new FormData();
    postData.append("iGuestId", id);

    try {
      const response = await deleteGuestMasters(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        guestMasters();
      }
    } catch (error) {}
  };

  const handleDeleteGuest = (id) => {
    SweetDelete({
      title: "Are you sure?",
      text: "Your will not be able to recover this Guest",
      icon: "warning",
      onConfirm: () => handleConfirm(id),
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
              type="text"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              onInput={cleanInputSpaces}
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
          className="bg-white rounded p-6 flex flex-col mt-6 shadow"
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
                  <th className="pr-0.5 pl-1">#</th>
                  <th className="px-1 py-2">Image</th>
                  <th className="px-1 py-2">Full Name</th>
                  <th className="px-1 py-2">Added Date</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {guestData.map((item, ind) => (
                  <tr
                    key={item.iDeviosGuestId}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">{ind + 1}</td>
                    <td className="p-1">
                      <img
                        src={item.vGuestImage}
                        className="h-auto w-[60px] p-1 border border-[#626e82] rounded"
                      />
                    </td>
                    <td className="p-1">{item.vGuestName}</td>
                    <td className="p-1">{formatDate(item.dAddedDate)}</td>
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
                          onClick={() => handleEditGuest(item)}
                        >
                          <BiEdit size={20} />
                        </button>
                        <button
                          className=""
                          onClick={() => handleDeleteGuest(item.iDeviosGuestId)}
                        >
                          <RiDeleteBinLine size={20} />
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

      <GuestModal
        guestModal={guestModal}
        setGuestModal={setGuestModal}
        guestMasters={guestMasters}
      />
    </>
  );
}
