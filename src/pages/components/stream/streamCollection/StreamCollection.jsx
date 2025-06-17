import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import { Card } from "@/components/ui/card";
import {
  deleteStreamCollection,
  getStreamCollections,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import MiniLoader from "../../common/loader/MiniLoader";
import InfiniteScroll from "react-infinite-scroll-component";
import { SweetDelete } from "../../common/modal/SweetDelete";
import { ROUTES } from "@/utils/constants";
import { useNavigate } from "react-router-dom";

export default function StreamCollection() {
  const navigate = useNavigate();
  const [collection, setCollection] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(8);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getStreamCollectionData({ reset: offset === 0 });
  }, [offset]);

  //get exercise category
  const getStreamCollectionData = async ({ reset = false } = {}) => {
    if (loading) return;
    setLoading(true);

    const currentOffset = reset ? 0 : offset;
    const data = { limit, offset: currentOffset };

    try {
      const response = await getStreamCollections(data);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.settings?.data?.listing;

        if (offset == 0) {
          setCollection(rawList);
        } else {
          setCollection((prev) => [...prev, ...rawList]);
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

    postData.append("collectionID", id);

    try {
      const response = await deleteStreamCollection(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        setOffset(0);
        await getStreamCollectionData({ reset: true });
        toastr.success(response?.settings?.message);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteCategory = (id) => {
    SweetDelete({
      title: "Are you sure?",
      text: "You want to delete collection?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(id),
    });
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
            Stream Collections
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div onClick={() => navigate(ROUTES.ADD_STREAM_COLLECTION)}>
              <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] text-white font-muli px-[12px] py-[10px] rounded text-[14px] cursor-pointer gap-2 font-semibold ">
                <div>
                  <FaPlus />
                </div>
                <div>Create A New Collection</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:-mt-12">
        <InfiniteScroll
          scrollableTarget="scrollableFeed"
          dataLength={collection.length}
          next={handleNextScroll}
          hasMore={collection.length < totalRecords}
          loader={loading && <MiniLoader />}
          scrollThreshold="95%"
        >
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-7 p-8 z-30">
            {collection.map((item, ind) => (
              <Card
                key={item.iStreamWorkoutCollectionId}
                className="!rounded relative  border-0 h-min"
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className="mb-1 overflow-hidden rounded-t aspect-[1/1]">
                  <img
                    src={item.vImage}
                    alt={item.vStreamCollectionTitle}
                    className="w-full h-full object-cover "
                  />
                </div>

                <div className="">
                  <div className="text-[#464855] font-comfortaa text-[15.68px] font-bold px-3 mt-4 overflow-ellipsis overflow-hidden whitespace-nowrap">
                    {item.vStreamCollectionTitle}
                  </div>
                  <div className="flex flex-col gap-[12px] px-3">
                    <div className="text-[#6b6f80] font-muli text-[14px] font-normal overflow-ellipsis overflow-hidden whitespace-nowrap">
                      {item.vStreamCollectionSubtitle}
                    </div>
                    <div className="text-[#6b6f80] font-muli text-[14px] font-normal overflow-ellipsis overflow-hidden whitespace-nowrap min-h-[20px]">
                      {item.vStreamCollectionDescription}
                    </div>
                    <div className="text-[#6b6f80] font-muli text-[14px] font-bold overflow-ellipsis overflow-hidden whitespace-nowrap">
                      Show Title In App : {item.eTitleShowInApp}
                    </div>
                    <div className="text-[#6b6f80] font-muli text-[14px] font-bold overflow-ellipsis overflow-hidden whitespace-nowrap">
                      Show Subtitle In App : {item.eTitleShowInApp}
                    </div>
                  </div>

                  <div className="flex justify-end p-2 mt-2 mb-1">
                    <div className="flex gap-1">
                      <button
                        // onClick={() => handleEditCategory(item)}
                        onClick={() =>
                          navigate(ROUTES.ADD_STREAM_COLLECTION, {
                            state: item,
                          })
                        }
                        className="h-[36px] w-[36px] rounded bg-[#464855] text-white hover:brightness-120 items-center-center"
                      >
                        <BiEdit size={15} className="m-auto" />
                      </button>
                      <button
                        onClick={() =>
                          handleDeleteCategory(item.iStreamWorkoutCollectionId)
                        }
                        className="h-[36px] w-[36px] rounded bg-[#FA626B] text-white hover:brightness-120"
                      >
                        <RiDeleteBinLine size={15} className="m-auto" />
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
