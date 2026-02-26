import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import { SweetDelete } from "../common/modal/SweetDelete";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteDietPlan, getDietPlanList } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import MiniLoader from "../common/loader/MiniLoader";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";
import { LuFile } from "react-icons/lu";

export default function DietPlans() {
  const navigate = useNavigate();
  const [dietPlans, setdietPlans] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(8);
  const [offset, setOffset] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDietPlansData({ reset: offset === 0 });
  }, [offset]);

  //get exercise category
  const getDietPlansData = async ({ reset = false } = {}) => {
    if (loading) return;
    setLoading(true);

    const currentOffset = reset ? 0 : offset;
    const data = { limit, offset: currentOffset };

    try {
      const response = await getDietPlanList(data);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.settings?.data?.dietPlans;

        if (offset == 0) {
          setdietPlans(rawList);
        } else {
          setdietPlans((prev) => [...prev, ...rawList]);
        }
        setTotalRecords(response?.settings?.totalRecords);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async (id) => {
    const postData = new FormData();

    if (id == "mainDelete") {
      const selectedIds = selectedItems.join(",");
      postData.append("id", selectedIds);
    } else {
      postData.append("id", id);
    }

    try {
      const response = await deleteDietPlan(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        await getDietPlansData({ reset: true });
        setOffset(0);
        setSelectedItems([]);
        toastr.success(response?.settings?.message);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteCategory = (id) => {
    SweetDelete({
      title: "Are you sure?",
      text: "You want to delete this diet plan?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(id),
    });
  };

  const handleSelectItems = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleEditCategory = (item) => {
    setModalStatus((pre) => ({ ...pre, show: true, isEdit: true, item }));
  };

  const handleNextScroll = () => {
    if (loading) return;
    setOffset((prev) => prev + 1);
  };

  return (
    <div className="mx-auto">
      <div
        className="h-auto top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center mb-4">
          <div className="text-white font-comfortaa font-bold text-[21px]">
            Diet Plan
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            {selectedItems.length > 0 && (
              <div className="flex">
                <button
                  className="bg-[#fa626b] text-white px-[12px] py-[10px] rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                  onClick={() => handleDeleteCategory("mainDelete")}
                >
                  Delete
                  <AiOutlineDelete size={16} />
                </button>
              </div>
            )}

            <div
              onClick={() => {
                navigate(ROUTES.ADD_DIET_PLAN);
              }}
            >
              <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] text-white font-muli px-[12px] py-[10px] rounded text-[14px] cursor-pointer gap-2 font-semibold ">
                <div>
                  <FaPlus />
                </div>
                <div>Create New Diet Plan</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:-mt-14">
        <InfiniteScroll
          scrollableTarget="scrollableFeed"
          dataLength={dietPlans.length}
          next={handleNextScroll}
          hasMore={dietPlans.length < totalRecords}
          loader={loading && <MiniLoader />}
          scrollThreshold="95%"
        >
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 p-8 z-30">
            {dietPlans.map((item) => (
              <Card
                key={item.iDietPlanId}
                className="!rounded relative  border-0 transition-transform duration-300 transform hover:scale-105"
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className=" mb-2 overflow-hidden rounded-t aspect-[3/4]">
                  <img
                    src={item.vImage}
                    alt={item.vDietName}
                    className="w-full h-full object-cover "
                  />
                </div>

                <div className="p-3">
                  <div className="text-[#464855] font-comfortaa mb-4 text-[15.68px] font-bold overflow-ellipsis overflow-hidden whitespace-nowrap">
                    {item.vDietName}
                  </div>

                  <div className="flex justify-between mb-3">
                    <div
                      onClick={() => {
                        handleSelectItems(item.iDietPlanId);
                      }}
                      className="ml-3 flex items-center gap-2"
                    >
                      <div
                        className={` transition transform active:scale-125 w-7 h-7 border-2 rounded-full border-[#5ed84f] flex items-center justify-center cursor-pointer group
      ${
        selectedItems.includes(item.iDietPlanId)
          ? "bg-[#5ed84f] w-9 h-9"
          : "bg-white"
      }`}
                      >
                        <BsCheckLg
                          className={`text-base transition-opacity duration-200 
        ${
          selectedItems.includes(item.iDietPlanId)
            ? "text-white opacity-100"
            : "text-[#5ed84f] opacity-0 group-hover:opacity-100"
        }`}
                        />
                      </div>
                    </div>
                    <div className="right-4 flex gap-1">
                      <button
                        onClick={() => handleDeleteCategory(item.iDietPlanId)}
                        className="h-[36px] w-[36px] rounded bg-[#FA626B] text-white hover:brightness-120"
                      >
                        <RiDeleteBinLine size={15} className="m-auto" />
                      </button>
                      <button
                        onClick={() =>
                          navigate(ROUTES.ADD_DIET_PLAN, {
                            state: item,
                          })
                        }
                        className="h-[36px] w-[36px] rounded bg-[#464855] text-white hover:brightness-120 items-center-center"
                      >
                        <BiEdit size={15} className="m-auto" />
                      </button>
                      <button
                        onClick={() => window.open(item.vPdf, "_blank")}
                        className="h-[36px] w-[36px] rounded bg-[#FA626B] text-white hover:brightness-120"
                      >
                        <LuFile size={15} className="m-auto" color="white" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
}
