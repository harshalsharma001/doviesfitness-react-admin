import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import { Card } from "@/components/ui/card";
import { AiOutlineDelete } from "react-icons/ai";
import { deleteVideoCategory, getVideoCategory } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import MiniLoader from "../../common/loader/MiniLoader";
import InfiniteScroll from "react-infinite-scroll-component";
import { SweetDelete } from "../../common/modal/SweetDelete";
import ModalVideoCategory from "./ModalVideoCategory";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";

export default function VideoCategory() {
  const navigate = useNavigate();
  const [videoCategory, setVideoCategory] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [modalStatus, setModalStatus] = useState({ show: false });
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getDietCategoryData({ reset: offset === 0 });
  }, [offset, refreshKey]);

  //get exercise category
  const getDietCategoryData = async ({ reset = false } = {}) => {
    if (loading) return;
    setLoading(true);

    const currentOffset = reset ? 0 : offset;
    const data = { limit, offset: currentOffset };

    try {
      const response = await getVideoCategory(data);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.settings?.data?.listing;

        if (offset == 0) {
          setVideoCategory(rawList);
        } else {
          setVideoCategory((prev) => [...prev, ...rawList]);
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
      postData.append("category_id", selectedIds);
    } else {
      postData.append("category_id", id);
    }

    try {
      const response = await deleteVideoCategory(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        await getDietCategoryData({ reset: true });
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
      text: "You want to delete category?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(id),
    });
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
            Video Category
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
                setModalStatus((pre) => ({ ...pre, show: true }));
              }}
            >
              <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] text-white font-muli px-[12px] py-[10px] rounded text-[14px] cursor-pointer gap-2 font-semibold ">
                <div>
                  <FaPlus />
                </div>
                <div>Create New Video Category</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:-mt-14">
        <InfiniteScroll
          scrollableTarget="scrollableFeed"
          dataLength={videoCategory.length}
          next={handleNextScroll}
          hasMore={videoCategory.length < totalRecords}
          loader={loading && <MiniLoader />}
          scrollThreshold="95%"
        >
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-4 gap-x-4 p-8 z-30">
            {videoCategory.map((item) => (
              <Card
                key={item.iStreamVideoCategoryId}
                className="!rounded relative  border-0"
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  className="mb-1 overflow-hidden rounded-t aspect-[1/1] cursor-pointer"
                  onClick={() => navigate(ROUTES.STREAM_VIDEO_CATEGORY_DETAIL)}
                >
                  <img
                    src={item.vCategoryImage}
                    alt={item.vCategoryName}
                    className="w-full h-full object-cover "
                  />
                </div>

                <div className="">
                  <div
                    className="text-[#464855] font-comfortaa text-[15.68px] font-bold p-2 cursor-pointer"
                    onClick={() =>
                      navigate(ROUTES.STREAM_VIDEO_CATEGORY_DETAIL)
                    }
                  >
                    {item.vCategoryName}
                  </div>

                  <div className="flex justify-end border-t border-t-[#e2e2e2] p-2">
                    <div className="flex gap-1">
                      <button
                        onClick={() =>
                          handleDeleteCategory(item.iStreamVideoCategoryId)
                        }
                        className="h-[36px] w-[36px] rounded bg-[#FA626B] text-white hover:brightness-120"
                      >
                        <RiDeleteBinLine size={15} className="m-auto" />
                      </button>
                      <button
                        onClick={() => handleEditCategory(item)}
                        className="h-[36px] w-[36px] rounded bg-[#464855] text-white hover:brightness-120 items-center-center"
                      >
                        <BiEdit size={15} className="m-auto" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </InfiniteScroll>
      </div>

      <ModalVideoCategory
        modalStatus={modalStatus}
        setModalStatus={setModalStatus}
        offset={offset}
        setOffset={setOffset}
        setVideoCategory={setVideoCategory}
        setRefreshKey={setRefreshKey}
      />
    </div>
  );
}
