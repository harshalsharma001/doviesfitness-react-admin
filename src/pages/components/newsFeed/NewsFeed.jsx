import React from "react";
import { ROUTES } from "@/utils/constants";
import { FaPlus } from "react-icons/fa6";
import { FiPlay } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function NewsFeed() {
  const navigate = useNavigate();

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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-7 gap-y-4">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="relative rounded-t-sm overflow-hidden cursor-pointer"
              onClick={() =>
                navigate(ROUTES.NEWS_FEED_DETAIL.replace(":id", i + 1))
              }
            >
              <div className="aspect-[1/1]">
                <img
                  src="https://d1n9vl26vbyc5s.cloudfront.net/news_feed_image/medium/mindiii-20241211110344.jpeg"
                  alt={`Thumbnail ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Play button example (optional) */}
              {i % 2 == 0 && (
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
      </div>
    </>
  );
}
