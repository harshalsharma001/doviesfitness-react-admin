import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaPlus } from "react-icons/fa6";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { IoIosArrowDown } from "react-icons/io";
import {
  deleteUsersData,
  exportCSV,
  exportWebSubscription,
  getSubscriptionList,
  getUsersData,
} from "@/services/APIClient";
import Pagination from "../common/pagination/Pagination";
import { SETTINGS } from "@/utils/statusCodes";
import { BiEdit } from "react-icons/bi";
import { formatDate } from "@/helper/dateFormatter";
import { FiUser } from "react-icons/fi";
import useDebounce from "../common/debounce/useDebounce";
import toastr from "toastr";
import { SweetDelete } from "../common/modal/SweetDelete";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";

export default function Users() {
  const [searchKey, setSearchKey] = useState("");
  const [userKey, setUserKey] = useState("");
  const [userType, setUserType] = useState("All Users");
  const [subscriptionType, setSubscriptionType] = useState({
    label: "Web Subscription",
    value: "",
  });
  const [subscriptionOption, setSubscriptionOption] = useState([]);
  const debouncedSearch = useDebounce(searchKey, 500);
  const debouncedUser = useDebounce(userKey, 500);
  const [modalStatus, setModalStatus] = useState({
    show: false,
    isEdit: false,
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [usersData, setUsersData] = useState([]);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const navigate = useNavigate();

  const allSelected =
    usersData.length > 0 && selectedRows.length === usersData.length;

  const userOptions = [
    { label: "All Users", value: "All Users" },
    { label: "Free", value: "Free" },
    { label: "All Subscribers", value: "Paid" },
    { label: "One Month", value: "1 MONTH" },
    { label: "Three Months", value: "3 MONTHS" },
    { label: "One Year", value: "1 YEAR" },
    { label: "Lifetime", value: "forever" },
  ];

  const csvOptions = [
    { label: "Free", value: "Free" },
    { label: "Subscriber", value: "Paid" },
    { label: "All Users", value: "All" },
    { label: "One Month", value: "2" },
    { label: "Three Months", value: "3" },
    { label: "One Year", value: "4" },
    { label: "Lifetime", value: "forever" },
    { label: "Unsubscriber", value: "FreePastSubscription" },
  ];

  const [openPopover, setOpenPopover] = useState(null);

  useEffect(() => {
    fetchUserData();
  }, [offset, debouncedSearch, debouncedUser, userType, subscriptionType]);

  useEffect(() => {
    fetchSubscriptionList();
  }, []);

  useEffect(() => {
    if (!debouncedUser || !debouncedSearch || userType || subscriptionType) {
      setOffset(0);
    }
  }, [debouncedUser, debouncedSearch, userType, subscriptionType]);

  const fetchUserData = async () => {
    let params = {
      limit,
      offset,
      eUserType: userType == "All Users" ? "" : userType,
      vName: debouncedSearch,
      vUserName: debouncedUser,
      subscriptionId: subscriptionType.value,
    };

    try {
      const response = await getUsersData(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.users;
        setUsersData(responseData);
        setTotalRecords(response?.settings?.totalRecords);
      } else {
        setUsersData([]);
        setTotalRecords(0);
      }
    } catch (error) {}
  };

  const fetchSubscriptionList = async () => {
    try {
      const response = await getSubscriptionList();
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.planList;
        const filteredOption = responseData.map((val) => {
          return { label: val.package_name, value: val.id };
        });
        setSubscriptionOption(filteredOption);
      }
    } catch (error) {}
  };

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
    setSelectedRows([]);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(usersData.map((r) => r.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (iCustomerId) => {
    setSelectedRows((prev) =>
      prev.includes(iCustomerId)
        ? prev.filter((item) => item !== iCustomerId)
        : [...prev, iCustomerId]
    );
  };

  const renderTypeText = () => {
    switch (userType) {
      case "Paid":
        return "All Subscribers";
      case "forever":
        return "Forever";
      default:
        return userType;
    }
  };

  const renderSubscriptionText = () => {
    switch (subscriptionType.val) {
      case 0:
        return "All users";
      default:
        return subscriptionType.label;
    }
  };

  const renderPaymentPlatform = (val) => {
    // 0:Itune, 1:Google, 2:Paypal, 3:Stripe -> get from backend side

    switch (val) {
      case "0":
        return "Itune";
      case "1":
        return "Google Play";
      case "2":
        return "PayPal";
      case "3":
        return "Stripe";
      default:
        return "N/A";
    }
  };

  const handleConfirm = async () => {
    const selectedTags = selectedRows.join(",");
    const postData = new FormData();
    postData.append("yourArray", selectedTags);

    try {
      const response = await deleteUsersData(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setSelectedRows([]);
        setOffset(0);
        fetchUserData();
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteUser = () => {
    if (!selectedRows.length) {
      toastr.warning("Please select atleast one user");
      return;
    }
    SweetDelete({
      title: "Delete User",
      text: "Are you sure Delete?",
      icon: "warning",
      onConfirm: handleConfirm,
    });
  };

  const handleExportCSV = async (value) => {
    const postData = new FormData();
    postData.append("type", value);
    let type = { type: value };

    try {
      const response = await exportCSV(type);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        // downloadCSV(response?.settings?.data);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleExportWebCSV = async (value) => {
    const postData = new FormData();
    postData.append("type", value);
    let type = { id: value };

    try {
      const response = await exportWebSubscription(type);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        // downloadCSV(response?.settings?.data);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  // Helper to close popover
  const closePopover = () => setOpenPopover(null);

  const downloadCSV = (csvData, filename = "users.csv") => {
    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="">
      <div
        className="h-auto top-0 w-full z-0 px-8 py-4 pb-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center gap-4 mt-4">
          <div className="text-white font-comfortaa font-bold text-[21px]">
            Users
          </div>

          <div className="flex gap-5">
            <div className="text-white font-comfortaa font-bold">
              <Popover
                open={openPopover === "csv"}
                onOpenChange={(open) => setOpenPopover(open ? "csv" : null)}
              >
                <PopoverTrigger asChild className="cursor-pointer">
                  <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli">
                    <div>Export CSV</div>
                    <div>
                      <IoIosArrowDown size={14} />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  side="bottom"
                  className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                >
                  <div className="flex flex-col font-normal text-[14px] font-muli text-[#2a2e30]">
                    {csvOptions.map((item) => (
                      <div
                        key={item.value}
                        className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                        onClick={() => {
                          handleExportCSV(item.value);
                          closePopover();
                        }}
                      >
                        <div>{item.label}</div>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <div className="text-white font-comfortaa font-bold">
              <Popover
                open={openPopover === "webSub"}
                onOpenChange={(open) => setOpenPopover(open ? "webSub" : null)}
              >
                <PopoverTrigger asChild className="cursor-pointer">
                  <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli">
                    <div>Export Web Subscription</div>
                    <div>
                      <IoIosArrowDown size={14} />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  side="bottom"
                  className="w-auto bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 max-h-[250px] overflow-auto text-[14px] font-muli text-[#2a2e30]"
                >
                  <div
                    className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                    onClick={() => {
                      handleExportWebCSV("All");
                      closePopover();
                    }}
                  >
                    <div>All Users (Web Subscribed)</div>
                  </div>
                  {subscriptionOption.map((item) => (
                    <div
                      key={item.value}
                      className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                      onClick={() => {
                        handleExportWebCSV(item.value);
                        closePopover();
                      }}
                    >
                      <div>{item.label}</div>
                    </div>
                  ))}
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 -mt-8">
        <div
          className="bg-[#fff] rounded flex-row justify-between items-center flex-wrap grid grid-cols-12 space-x-7 p-4 mt-4 w-full"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="md:col-span-7 col-span-12 flex flex-wrap lg:flex-nowrap items-center gap-4">
            <div className="mt-1 flex gap-1">
              <input
                type="text"
                placeholder="Search"
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="max-w-[150px] py-2 text-base border-[#cacfe7] pl-5 pr-5 rounded 
              !shadow-none text-[#3B4781] placeholder:text-[#bdc2da] 
              [placeholder-font-weight:400] placeholder:text-[14px] border-[1px] 
              focus:border-[#6967CE] focus-visible:outline-none"
              />
              <input
                type="text"
                placeholder="Search By Username"
                value={userKey}
                onChange={(e) => setUserKey(e.target.value)}
                className="max-w-[150px] py-2 text-base border-[#cacfe7] pl-5 pr-5 rounded 
              !shadow-none text-[#3B4781] placeholder:text-[#bdc2da] 
              [placeholder-font-weight:400] placeholder:text-[14px] border-[1px] 
              focus:border-[#6967CE] focus-visible:outline-none"
              />
            </div>
            <div>
              <div className="text-white font-comfortaa font-bold">
                <Popover
                  open={openPopover === "userType"}
                  onOpenChange={(open) =>
                    setOpenPopover(open ? "userType" : null)
                  }
                >
                  <PopoverTrigger asChild className="cursor-pointer">
                    <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli min-w-max">
                      <div>{renderTypeText()}</div>
                      <div>
                        <IoIosArrowDown size={14} />
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="bottom"
                    className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                  >
                    <div className="flex flex-col font-normal text-[14px] font-muli text-[#2a2e30]">
                      {userOptions.map((item) => (
                        <div
                          key={item.value}
                          className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                          onClick={() => {
                            setUserType(item.value);
                            closePopover();
                          }}
                        >
                          <div>{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div>
              <div className="text-white font-comfortaa font-bold">
                <Popover
                  open={openPopover === "subscription"}
                  onOpenChange={(open) =>
                    setOpenPopover(open ? "subscription" : null)
                  }
                >
                  <PopoverTrigger asChild className="cursor-pointer">
                    <div className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli min-w-max">
                      <div>{renderSubscriptionText()}</div>
                      <div>
                        <IoIosArrowDown size={14} />
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="bottom"
                    className="w-full bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-2 mb-2 font-muli max-h-[250px] overflow-auto"
                  >
                    <div className="flex flex-col font-normal text-[14px] font-muli text-[#2a2e30]">
                      <div
                        className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                        onClick={() => {
                          setSubscriptionType({
                            label: "Web Subscription",
                            value: "",
                          });
                          closePopover();
                        }}
                      >
                        <div>Clear Filter</div>
                      </div>
                      <div
                        className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                        onClick={() => {
                          setSubscriptionType({ label: "All Users", value: 0 });
                          closePopover();
                        }}
                      >
                        <div>All Users (Web Subscribed)</div>
                      </div>
                      {subscriptionOption.map((item) => (
                        <div
                          key={item.value}
                          className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                          onClick={() => {
                            setSubscriptionType(item);
                            closePopover();
                          }}
                        >
                          <div>{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-end md:col-span-5 col-span-12">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              // onClick={() => navigate(ROUTES.ADD_USERS)}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add User</div>
            </div>

            <div>
              <button
                className="bg-[#fa626b] text-white px-6 py-2.5 rounded flex items-center gap-1 cursor-pointer text-sm h-10.5 font-semibold justify-end"
                onClick={handleDeleteUser}
              >
                <AiOutlineDelete size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 mt-6">
        <div
          className="bg-white rounded p-5 flex flex-col shadow"
          style={{
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="overflow-x-auto mb-4">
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
                  <th className="min-w-[115px] px-1 py-2">User</th>
                  <th className="min-w-[115px] px-1 py-2">Full Name</th>
                  <th className="px-1 py-2">Plan Type</th>
                  <th className="px-1 py-2">Payment Platform</th>
                  <th className="px-1 py-2">Plan Start Date</th>
                  <th className="px-1 py-2">Plan End Date</th>
                  <th className="px-1 py-2">Created On</th>
                  <th className="px-1 py-2">Status</th>
                  <th className="px-1 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((item, ind) => (
                  <tr
                    key={item.id}
                    className=" text-[#6B6F80] font-muli group hover:bg-gray-50"
                    style={{ fontSize: "14px", fontWeight: 400 }}
                  >
                    <td className="p-1">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.iCustomerId)}
                        onChange={() => handleSelectRow(item.iCustomerId)}
                      />
                    </td>
                    <td className="p-1">
                      <div className="cursor-pointer">
                        <div className="flex items-center gap-1">
                          <img
                            src={item.vProfileImage}
                            className="h-[60px] w-[60px] p-0.5 rounded-full border border-[#626e82] object-cover"
                          />
                          {item.is_admin == "Yes" && (
                            <FiUser
                              color="green"
                              size={22}
                              title="Admin User"
                            />
                          )}
                        </div>
                        <div className="text-[#6967ce]">@{item.vUserName}</div>
                      </div>
                    </td>
                    <td className="p-1 text-[#6967ce] cursor-pointer">
                      {item.vName}
                    </td>
                    <td className="p-1">{item.vSubscriptionPlanType}</td>
                    <td className="p-1">
                      {renderPaymentPlatform(item.iPaymentPlatformType)}
                    </td>
                    <td className="p-1">{formatDate(item.dtStartDate)}</td>
                    <td className="p-1">{formatDate(item.dtEndDate)}</td>
                    <td className="p-1">{formatDate(item.dtAddedDate)}</td>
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
    </div>
  );
}
