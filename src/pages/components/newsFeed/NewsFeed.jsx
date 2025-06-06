import React, { useEffect, useState } from "react";
import { ROUTES } from "@/utils/constants";
import { FaPlus } from "react-icons/fa6";
import { FiPlay } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { getFeedListning } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { sanitizeUrl } from "@/helper/sanitizeUrl";
import InfiniteScroll from "react-infinite-scroll-component";
import MiniLoader from "../common/loader/MiniLoader";

export default function NewsFeed() {
  const navigate = useNavigate();
  const [feedData, setFeedData] = useState([]);
  const [limit] = useState(6);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFeedList();
  }, [offset]);

  const fetchFeedList = async () => {
    if (loading) return;
    setLoading(true);

    let params = { limit, offset };

    try {
      const response = await getFeedListning(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data;
        if (offset == 0) {
          setFeedData(responseData);
        } else {
          setFeedData((prev) => [...prev, ...responseData]);
        }
        setTotalRecords(response?.settings?.totalRecords);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const handleNextScroll = () => {
    setOffset((prev) => prev + 1);
  };

  return (
    <>
      <div
        className="h-[120px] top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex justify-between items-center gap-1 sm:gap-4">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            News Feed
          </div>
          <div
            className="flex justify-between items-center bg-[#6967ce] text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold"
            onClick={() => navigate(ROUTES.NEW_FEED)}
          >
            <div>
              <FaPlus />
            </div>
            <div>Add News</div>
          </div>
        </div>
      </div>
      <div className="-mt-6 px-8">
        <InfiniteScroll
          scrollableTarget="scrollableFeed" // 👈 Important
          dataLength={feedData.length}
          next={handleNextScroll}
          hasMore={feedData.length < totalRecords}
          loader={loading && <MiniLoader />}
          // endMessage={
          //   <p className="text-center py-4 text-gray-500">No more feeds.</p>
          // }
          scrollThreshold="95%" // 👈 Trigger API when 95% of scroll is reached
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-7 gap-y-4">
            {feedData.map((val, i) => (
              <div
                key={i}
                className="relative rounded-t-sm overflow-hidden cursor-pointer bg-white"
                onClick={() =>
                  navigate(
                    ROUTES.NEWS_FEED_DETAIL.replace(":id", val?.iNewsFeedId)
                  )
                }
              >
                <div className="aspect-[1/1]">
                  <img
                    src={sanitizeUrl(val.vImage)}
                    alt={`Thumbnail ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Play button example (optional) */}
                {val?.eContentType == "Video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                    <FiPlay
                      size={40}
                      className="bg-red-500 rounded-full p-[10px] "
                      color="white"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </>
  );
}
