import { useParams } from "react-router-dom";
import doviesFly from "../../../assets/doviesFly.png";
import { FiClock } from "react-icons/fi";
import { FiHeart } from "react-icons/fi";
import { FiStar } from "react-icons/fi";
import { FiMoreHorizontal } from "react-icons/fi";
import { FiCopy } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { FiEdit } from "react-icons/fi";
import { FiTrash } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

const NewsFeedDetail = () => {
  const { id } = useParams();

  const comments = [
    { namedBy: "Rishabh", title: "Healthy Food" },
    { namedBy: "Pawan Sisodiya", title: "test" },
    { namedBy: "Riya Sharma", title: "Fit Life" },
    { namedBy: "Aman Mehta", title: "Yoga Time" },
    { namedBy: "Kriti Verma", title: "Low Carb" },
    { namedBy: "Sahil Kapoor", title: "Plant Power" },
    { namedBy: "Neha Singh", title: "Mindful Eat" },
    { namedBy: "Rahul Jain", title: "Superfoods" },
    { namedBy: "Divya Patel", title: "Quick Meals" },
    { namedBy: "Ankit Bansal", title: "Boost Meals" },
    { namedBy: "Aman Mehta", title: "Yoga Time" },
  ];

  return (
    <div className="">
      <div
        className="h-[120px] top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="text-white text-[21px] font-comfortaa font-bold">
          News Feed Detail
        </div>
      </div>

      <div className="-mt-7 px-8">
        <div className="bg-white rounded-sm shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-2 p-4 w-full justify-center">
            {/* Left - Image */}
            <div className="lg:w-[70%] w-full flex justify-center items-center border">
              <img
                src="https://d1n9vl26vbyc5s.cloudfront.net/news_feed_image/mindiii-20241219095132.jpeg"
                alt="News Feed"
                className="w-full max-w-[775px] h-[640px] object-contain"
              />
            </div>

            {/* Right - Info Panel */}
            <div className="lg:w-[35%] w-full shadow-s border border-gray-100 pl-0">
              <div className="mt-4 border-b px-4">
                <div className="flex items-center gap-3">
                  <Avatar className="cursor-pointer h-[50px] w-[50px]">
                    <AvatarImage src={doviesFly} alt="doviesFly" />
                    <AvatarFallback>Loading</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-normal text-[#464855] text-[21px] font-comfortaa">
                      mindiii
                    </span>
                  </div>
                </div>
                <div className="flex justify-end mb-0.5">
                  <span className="flex items-center gap-2 text-[16px] font-bold text-[#6b6f80] font-muli">
                    <FiClock />
                    <div>4 months ago</div>
                  </span>
                </div>
              </div>

              <div className="h-[430px] px-4 overflow-auto">
                <div className="flex flex-col gap-1 py-4">
                  <h2 className="text-[18px] font-normal font-comfortaa text-[#464855]">
                    @News Feed
                  </h2>
                  <p className="text-[12px] font-normal font-comfortaa text-[#6b6f80]">
                    Square Image
                  </p>
                </div>
                <hr className="mt-0" />
                <div className="mb-2 mt-2 font-comfortaa">
                  {comments.map((val) => {
                    return (
                      <p className="text-sm py-1 text-[16px] flex gap-1.5 flex-wrap">
                        <FiTrash size={16} className="text-[#fa626b]" />
                        <strong className="text-[#464855] font-semibold">
                          {val.namedBy}
                        </strong>
                        <span className="text-[#6b6f80]">{val.title}</span>
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* <div className="flex gap-4 border-t p-4 text-[#6b6f80] text-[18px]">
                <div className="flex flex-col items-center gap-1">
                  <span>
                    <FiHeart size={20} />
                  </span>
                  <span>2</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>
                    <FiStar size={20} />
                  </span>
                  <span>0</span>
                </div>
                <div className="ml-auto">
                  <Popover>
                    <PopoverTrigger asChild className="cursor-pointer">
                      <FiMoreHorizontal size={20} />
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      side="left"
                      sideOffset={10}
                      className="w-[165px] bg-[#fff] shadow-lg rounded-md right-[12px] top-1 p-0 mb-2 font-muli"
                    >
                      <div className="flex flex-col font-normal text-[12px] font-comfortaa">
                        <div className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]">
                          <div className="ml-2">
                            <FiCopy size={14} className="text-[#28afd0]" />
                          </div>
                          <div>Copy url</div>
                        </div>

                        <div className="flex items-center gap-2 cursor-pointer hover:bg-[#f9fafd] p-3 rounded">
                          <div className="ml-2">
                            <RxCross2 size={14} className="text-[#6b6f80]" />
                          </div>
                          <div>Inactive</div>
                        </div>

                        <div
                          className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                          onClick={() => navigate(ROUTES.LOGIN)}
                        >
                          <div className="ml-2">
                            <RxCross2 size={14} className="text-[#6b6f80]" />
                          </div>
                          <div>Allow Comment</div>
                        </div>

                        <div
                          className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                          onClick={() => navigate(ROUTES.LOGIN)}
                        >
                          <div className="ml-2">
                            <FiEdit size={14} className="text-[#6967ce]" />
                          </div>
                          <div>Edit</div>
                        </div>

                        <div
                          className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                          onClick={() => navigate(ROUTES.LOGIN)}
                        >
                          <div className="ml-2">
                            <FiTrash size={14} className="text-[#fa626b]" />
                          </div>
                          <div>Delete</div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsFeedDetail;
