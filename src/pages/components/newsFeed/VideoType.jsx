import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoMdCheckmark } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "../common/CustomSelect";
import thumbnail from "../../../assets/thumbnail.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { showAlert } from "@/utils/sweetAlert";
import { sanitizeUrl } from "@/helper/sanitizeUrl";
import { useNavigate } from "react-router-dom";
// import Blocker from "../common/Blocker/Blocker";
import { ROUTES } from "@/utils/constants";

export default function VideoType({
  handleCreateFeed,
  createdOptions,
  feedData,
}) {
  const navigate = useNavigate();

  const [options, setOptions] = useState({
    type: "square",
    allowComment: "Yes",
    newTag: "Yes",
    allowNotification: "Yes",
    featured: "Yes",
  });

  useEffect(() => {
    if (feedData) {
      setOptions({
        type: feedData?.nf_size == "landscape" ? "full" : "square",
        allowComment: feedData.nf_comment_allow,
        newTag: feedData.nf_IsDisplayNewTag,
        allowNotification: feedData.nf_is_NotificationAllow,
        featured: feedData.nf_is_featured,
      });
      setDescText(feedData.nf_description);
      setSelected([
        { value: feedData.nf_iCreatorId, label: feedData.dg_guest_name },
      ]);
      setVideoSrc(feedData.nf_video);
      setThumbSrc(feedData.nf_image);
    }
  }, []);

  useEffect(() => {
    // setThumbSrc(null);
  }, [options.type]);

  const [selected, setSelected] = useState([]);
  const [selectError, setSelectError] = useState("");
  const fileInputRef = useRef(null);
  const fileInputThumbRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbSrc, setThumbSrc] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbnails, setThumbnails] = useState([]);
  const [descText, setDescText] = useState("");

  useEffect(() => {
    if (thumbnails.length) {
      setThumbSrc(thumbnails[0].imageSrc);
      setThumbFile(thumbnails[0].file);
    }
  }, [thumbnails]);

  const handleVideoChange = (e, type) => {
    let videoURL;

    // For uploaded file
    if (!type) {
      const file = e?.target?.files?.[0];
      if (!file) return;

      setVideoFile(file); // or however you handle file state
      videoURL = URL.createObjectURL(file);
      setVideoSrc(videoURL);
    }

    // For edit mode with existing URL
    if (type === "getThumb") {
      videoURL = sanitizeUrl(feedData.nf_video); // this should be a valid video URL
    }

    const video = document.createElement("video");
    video.src = videoURL;
    video.crossOrigin = "anonymous";
    video.preload = "metadata";

    setVideoSrc(videoURL);

    video.onloadedmetadata = async () => {
      const duration = video.duration;

      // Set desired interval in seconds (e.g., every 2.5 seconds)
      const interval = 3;

      // Calculate how many thumbnails we'll generate
      const totalThumbnails = Math.floor(duration / interval);

      const generateThumbnail = (time, index) =>
        new Promise((resolve) => {
          video.currentTime = time;
          video.onseeked = () => {
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            // resolve(canvas.toDataURL("image/png"));
            canvas.toBlob((blob) => {
              resolve({
                imageSrc: canvas.toDataURL("image/png"),
                file: new File([blob], `thumb_${index}.png`, {
                  type: "image/png",
                }),
              });
            }, "image/png");
          };
        });

      const thumbnails = [];

      for (let i = 1; i <= totalThumbnails; i++) {
        const time = i * interval;
        if (time < duration) {
          const thumb = await generateThumbnail(time);
          thumbnails.push(thumb);
        }
      }

      setThumbnails(thumbnails);
      URL.revokeObjectURL(videoURL);
    };
  };

  const handleThumbChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setThumbSrc(event.target.result); // Set base64 preview
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveVideo = () => {
    setVideoSrc(null);
    setThumbSrc(null);
    setThumbnails([]);
  };

  const handleAddFeed = async () => {
    if (!videoSrc) {
      showAlert({
        title: "Oops!",
        text: "Please Select Video",
        icon: "error",
      });
      return;
    }
    if (!selected || selected.length === 0) {
      setSelectError("Please select creator");
      return;
    }

    handleCreateFeed({
      ...options,
      descText,
      videoFile,
      imageFile: thumbFile,
      contentType: "video",
      id: selected[0].value,
      feedId: feedData?.nf_news_feed_id || false,
    });
  };

  const handleCancelClick = () => {
    navigate(ROUTES.NEWS_FEED);
  };

  return (
    <div>
      {/* <Blocker /> */}

      <div className="-mt-6 mx-8 my-8">
        <div className="bg-white p-5 rounded">
          <div className="grid grid-cols-12 space-x-5">
            {/* Left Section */}
            <div className="col-span-12 lg:col-span-8">
              <div className="flex flex-row gap-3 justify-center mb-6 font-comfortaa font-normal text-[14px]">
                <button
                  className={`p-[22px] border border-dotted border-[#5e5bca] cursor-pointer ${
                    options.type === "square"
                      ? "text-white bg-[#5e5bca]"
                      : "text-[#5e5bca]"
                  }`}
                  onClick={() => {
                    setOptions((prev) => ({ ...prev, type: "square" }));
                    handleRemoveVideo();
                  }}
                >
                  Square
                </button>
                <button
                  className={`p-[22px] border border-dotted border-[#5e5bca] cursor-pointer w-[200px] ${
                    options.type === "full"
                      ? "text-white bg-[#5e5bca]"
                      : "text-[#5e5bca]"
                  }`}
                  onClick={() => {
                    setOptions((prev) => ({ ...prev, type: "full" }));
                    handleRemoveVideo();
                  }}
                >
                  Full
                </button>
              </div>

              <div
                className={`border-2 border-dashed border-[#6967ce] bg-[#f4f5fa] flex items-center justify-center rounded cursor-pointer ${
                  options.type == "square"
                    ? "max-w-[421px] aspect-[1/1]"
                    : "max-w-[800px] aspect-[16/9]"
                } mx-auto`}
                onClick={() =>
                  !videoSrc ? fileInputRef.current?.click() : null
                }
              >
                {!videoSrc ? (
                  <div
                    className={`text-gray-500 flex flex-col gap-3 items-center justify-center ${
                      options.type == "square" ? "" : ""
                    }`}
                  >
                    <FiUploadCloud size={70} color="#6967ce" />
                    <p className="text-center font-comfortaa text-[18px] text-[#464855] font-normal mx-2">
                      Drag and Drop a Media Files
                    </p>
                  </div>
                ) : (
                  <video
                    src={videoSrc}
                    controls
                    autoPlay
                    className={`${
                      options.type == "square"
                    }?"aspect-[1/1]":"aspect-[16/9]"`}
                  />
                )}
              </div>

              {videoSrc && (
                <div
                  className={`flex justify-end mt-3 mx-auto ${
                    options.type == "square" ? "max-w-[421px]" : "max-w-[800px]"
                  }`}
                >
                  <button
                    className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                    onClick={handleRemoveVideo}
                  >
                    <RxCross2 size={16} /> Remove Video
                  </button>
                  {/* {feedData && !thumbnails.length && (
                    <button
                      className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end ml-1"
                      onClick={() => handleVideoChange(null, "getThumb")}
                    >
                      <RxCross2 size={16} /> Get Thumb
                    </button>
                  )} */}
                </div>
              )}

              {/* Hidden file input */}
              <input
                type="file"
                accept="video/*"
                ref={fileInputRef}
                onChange={(e) => handleVideoChange(e, "")}
                style={{ display: "none" }}
              />
            </div>

            {/* Right Section */}
            <div className="col-span-12 lg:col-span-4 text-[#2b335e] mt-13">
              <div className="flex flex-col max-w-[270px]">
                <div className="font-comfortaa text-[#464855] text-[18px] font-bold mb-3">
                  Thumbnail Image
                </div>
                <div className="p-1 border border-[#626e82] rounded bg-[#f9fafd] aspect-[1/1]">
                  <img
                    src={thumbSrc || thumbnail}
                    alt="Thumbnail"
                    className="w-full max-w-[270px] object-cover rounded aspect-[1]"
                  />
                </div>
                {/* Hidden file input */}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputThumbRef}
                  onChange={handleThumbChange}
                  style={{ display: "none" }}
                />
              </div>
            </div>
          </div>

          {thumbnails.length > 0 && (
            <Carousel
              opts={{
                align: "start",
                loop: false,
              }}
              className="mt-4"
            >
              <CarouselContent className="flex-nowrap">
                {thumbnails.map((thumb, index) => (
                  <CarouselItem key={index} className="flex-none">
                    <img
                      src={thumb.imageSrc}
                      alt={`Thumbnail ${index}`}
                      className="w-[110px] h-auto aspect-[1/1] border-1 rounded border-black p-0.5 object-cover cursor-pointer"
                      onClick={() => {
                        setThumbSrc(thumb.imageSrc);
                        setThumbFile(thumb.file);
                      }}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-[-16px] bg-[#9872f4] text-white hover:!bg-[#9872f4] data-[disabled]:hidden" />
              <CarouselNext className="right-[-16px] bg-[#9872f4] text-white hover:!bg-[#9872f4] data-[disabled]:hidden" />
            </Carousel>
          )}

          <div className="flex flex-col justify-center items-center text-center gap-3 mt-5 font-comfortaa font-bold text-[18.2px] text-[#464855]">
            <div>Select a poster image from generated thumbnails</div>
            <div>OR</div>
            <div>Upload a poster image</div>
            <div
              className="border-2 border-dashed border-[#6967ce] w-full h-full max-h-[65px] max-w-[65px] aspect-[1/1] flex items-center justify-center mt-2 cursor-pointer"
              onClick={() => fileInputThumbRef.current?.click()}
            >
              <FiUploadCloud size={25} color="#6967ce" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded shadow mt-6 grid grid-cols-12">
          <div className="col-span-12 md:col-span-8 space-y-4 text-[#2b335e] font-muli">
            {[
              { key: "allowComment", label: "Allow Comment" },
              { key: "newTag", label: "Display New Tag?" },
              { key: "allowNotification", label: "Allow Notification?" },
              { key: "featured", label: "Featured?" },
            ].map(({ key, label }, idx) => (
              <div key={idx}>
                <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                  {label}
                  {key === "featured" && (
                    <span className="text-[#fa626b]"> *</span>
                  )}
                </p>
                <div className="flex gap-4 mt-1">
                  <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                    <input
                      type="radio"
                      name={key}
                      value="Yes"
                      checked={options[key] === "Yes"}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                    <input
                      type="radio"
                      name={key}
                      value="No"
                      checked={options[key] === "No"}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                    />
                    No
                  </label>
                </div>
              </div>
            ))}

            <div>
              <CustomSelect
                label={"Created By"}
                placeholder={"Please select creator"}
                isMulti
                options={selected.length >= 1 ? [] : createdOptions}
                value={selected}
                onChange={(selectedOptions) => {
                  const value = Array.isArray(selectedOptions)
                    ? selectedOptions.slice(0, 1)
                    : [selectedOptions];

                  setSelected(value);
                  // ✅ Clear error on selection
                  if (value.length > 0) setSelectError("");
                }}
                noOptionsMessage={() =>
                  selected.length >= 1
                    ? "You can select only 1 item"
                    : "No options"
                }
              />
              {selectError && (
                <p className="text-sm text-red-500 mt-1">{selectError}</p>
              )}
            </div>

            <div>
              <label className="block font-medium text-[18px] text-[#2b335e] font-muli mb-1">
                Description
              </label>
              <textarea
                className="w-full border rounded p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none placeholder:text-[#9CA3AF]"
                placeholder="Description"
                value={descText}
                onChange={(e) => setDescText(e.target.value)}
                rows="4"
              />
            </div>

            <div className="flex gap-2 mt-4 font-muli text-[14px] text-[#fff] font-semibold">
              <button
                className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                onClick={handleAddFeed}
              >
                {feedData ? "Update" : "Save"} <IoMdCheckmark size={22} />
              </button>
              <button
                className="bg-[#fa626b] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                onClick={handleCancelClick}
              >
                Cancel <RxCross2 size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
