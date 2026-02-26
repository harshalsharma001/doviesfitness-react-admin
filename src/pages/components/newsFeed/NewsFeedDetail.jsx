import { useNavigate, useParams } from "react-router-dom";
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
import { useEffect, useState } from "react";
import { getFeedDetails, updateFeedActions } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { showAlert } from "@/utils/sweetAlert";
import { IoMdCheckmark } from "react-icons/io";
import { SweetDelete } from "../common/modal/SweetDelete";
import toastr from "toastr";
import { ROUTES } from "@/utils/constants";

const NewsFeedDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [feedData, setFeedData] = useState(null);

  useEffect(() => {
    id && fetchFeedDetails();
  }, []);

  const fetchFeedDetails = async () => {
    let param = { NewsFeedId: id };

    try {
      const response = await getFeedDetails(param);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data;
        setFeedData(responseData);
      }
    } catch (error) {}
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(feedData?.shareUrl);
    showAlert({
      title: "url Copied",
      text: "",
      icon: "",
    });
  };

  const handleUpdateActions = async (type) => {
    const formaData = new FormData();
    formaData.append("feedId", id);
    formaData.append("type", type);

    try {
      const response = await updateFeedActions(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        fetchFeedDetails();
      }
    } catch (error) {}
  };

  const handleConfirm = async () => {
    const formaData = new FormData();
    formaData.append("feedId", id);
    formaData.append("type", "others");

    try {
      const response = await updateFeedActions(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        navigate(ROUTES.NEWS_FEED);
        fetchFeedDetails();
        toastr.success("Your feed has been deleted.");
      }
    } catch (error) {}
  };

  const handleDeleteFeed = async () => {
    SweetDelete({
      title: "Are you sure?",
      text: "You want to delete this feed?",
      icon: "warning",
      onConfirm: () => handleConfirm(),
    });
  };

  const handleEditFeed = () => {
    navigate(ROUTES.NEW_FEED, {
      state: feedData,
    });
  };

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
        {feedData && (
          <div className="bg-white rounded-sm shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-2 p-4 w-full justify-center">
              {/* Left - Image */}
              <div className="lg:w-[70%] w-full flex justify-center items-center border">
                {feedData.nf_ContentType == "Image" && (
                  <img
                    src={feedData.nf_image}
                    alt="News Feed"
                    className="w-full max-w-[775px] max-h-[640px] object-contain"
                  />
                )}
                {feedData.nf_ContentType == "Video" && (
                  <video src={feedData.nf_video} controls autoPlay />
                )}
              </div>

              {/* Right - Info Panel */}
              <div className="lg:w-[35%] w-full shadow-s border border-gray-100 pl-0">
                <div className="mt-4 border-b px-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="cursor-pointer h-[50px] w-[50px]">
                      <AvatarImage
                        src={feedData.dg_guest_image || doviesFly}
                        alt="doviesFly"
                        className="object-cover"
                      />
                      <AvatarFallback>Loading</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-normal text-[#464855] text-[21px] font-comfortaa">
                        {feedData.dg_guest_name}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-end mb-0.5">
                    <span className="flex items-center gap-2 text-[16px] font-bold text-[#6b6f80] font-muli">
                      <FiClock />
                      <div>{feedData.nf_added_date}</div>
                    </span>
                  </div>
                </div>

                <div className="h-[430px] px-4 overflow-auto">
                  <div className="flex flex-col gap-1 py-4">
                    <h2 className="text-[18px] font-normal font-comfortaa text-[#464855]">
                      @News Feed
                    </h2>
                    <p className="text-[12px] font-normal font-comfortaa text-[#6b6f80]">
                      {feedData.nf_description}
                    </p>
                  </div>
                  <hr className="mt-0" />
                  <div className="mb-2 mt-2 font-comfortaa">
                    {feedData.commentList.map((val) => {
                      return (
                        <p className="text-sm py-1 text-[16px] flex gap-1.5 flex-wrap">
                          <FiTrash size={16} className="text-[#fa626b]" />
                          <strong className="text-[#464855] font-semibold">
                            {val?.namedBy}
                          </strong>
                          <span className="text-[#6b6f80]">{val?.title}</span>
                        </p>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4 border-t p-4 text-[#6b6f80] text-[18px]">
                  <div className="flex flex-col items-center gap-1">
                    <span>
                      <FiHeart size={20} />
                    </span>
                    <span>{feedData.likecount}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span>
                      <FiStar size={20} />
                    </span>
                    <span>{feedData.favcount}</span>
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
                          <div
                            className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                            onClick={() => handleCopyUrl()}
                          >
                            <div className="ml-2">
                              <FiCopy size={14} className="text-[#28afd0]" />
                            </div>
                            <div>Copy url</div>
                          </div>

                          <div
                            className="flex items-center gap-2 cursor-pointer hover:bg-[#f9fafd] p-3 rounded"
                            onClick={() => handleUpdateActions(1)}
                          >
                            {feedData.nf_status == "Active" ? (
                              <>
                                <div className="ml-2">
                                  <RxCross2
                                    size={14}
                                    className="text-[#6b6f80]"
                                  />
                                </div>
                                <div>Inactive</div>
                              </>
                            ) : (
                              <>
                                <div className="ml-2">
                                  <IoMdCheckmark
                                    size={14}
                                    className="text-[#5ed84f]"
                                  />
                                </div>
                                <div>Active</div>
                              </>
                            )}
                          </div>

                          <div
                            className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                            onClick={() => handleUpdateActions(2)}
                          >
                            {feedData.nf_comment_allow == "Yes" ? (
                              <div className="ml-2">
                                <RxCross2
                                  size={14}
                                  className="text-[#6b6f80]"
                                />
                              </div>
                            ) : (
                              <div className="ml-2">
                                <IoMdCheckmark
                                  size={14}
                                  className="text-[#5ed84f]"
                                />
                              </div>
                            )}
                            <div>Allow Comment</div>
                          </div>

                          <div
                            className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                            onClick={() => handleEditFeed()}
                          >
                            <div className="ml-2">
                              <FiEdit size={14} className="text-[#6967ce]" />
                            </div>
                            <div>Edit</div>
                          </div>

                          <div
                            className="flex items-center gap-2 cursor-pointer p-3 rounded hover:bg-[#f9fafd]"
                            onClick={() => handleDeleteFeed()}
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
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsFeedDetail;
