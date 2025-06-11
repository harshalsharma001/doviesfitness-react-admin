import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import thumbnail from "../../../assets/thumbnail.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { editExercise } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ModalEditExerciseRight({
  showEditScreen,
  setShowEditScreen,
  handleGetExerciseList,
  setOffset,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const fileInputRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbSrc, setThumbSrc] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbnails, setThumbnails] = useState([]);

  useEffect(() => {
    setValue("exerciseName", showEditScreen?.value);
  }, []);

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

      // ✅ Check if file size is greater than 10MB (10 * 1024 * 1024 bytes)
      const MAX_SIZE = 10 * 1024 * 1024;
      if (file.size > MAX_SIZE) {
        toastr.error("File size is too large. Valid size : Less than 10 MB");
        return;
      }

      const nameWithoutExtension = file.name.split(".").slice(0, -1).join(".");
      setValue("exerciseName", nameWithoutExtension);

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

  const handleRemoveVideo = () => {
    setVideoSrc(null);
    setThumbSrc(null);
    setThumbnails([]);
    setValue("exerciseName", "");
  };

  const handleClose = () => {
    setShowEditScreen({
      show: false,
      value: "",
      id: "",
    });
    reset();
  };

  const onValid = async (data) => {
    const postData = new FormData();
    postData.append("id", showEditScreen.id);
    postData.append("exerciseName", data.exerciseName);

    if (videoFile) {
      postData.append("video", videoFile);
      postData.append("thumbnail", thumbFile);
    }

    try {
      const response = await editExercise(postData);
      console.log(response, "response");

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setOffset(0);
        await handleGetExerciseList({ reset: true });
        handleClose();
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  return (
    <>
      {/* <button
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white p-3 rounded"
      >
        Open Modal
      </button> */}
      <div
        //   className={`
        //   fixed top-0 h-full z-[99999] bg-white
        //   transform transition-transform duration-500 ease-in-out
        //   ${
        //     showModal
        //       ? "translate-x-full opacity-100"
        //       : "translate-x-full opacity-100"
        //   }
        //     w-[-webkit-fill-available]
        //     flex flex-col items-center p-4 md:p-6 lg:p-6
        // `}

        style={{
          // width: "-webkit-fill-available",
          maxHeight: "100vh",
          // position: "fixed",
          overflowY: "auto",
          // top: 0,
          // right: 0,
          backgroundColor: "#f4f5fa",
          // zIndex: 99999,
          // transform: showModal ? "translateX(0)" : "translateX(100vw)",
          transition: showEditScreen.show
            ? "transform 0.5s ease-in-out"
            : "transform 0.5s ease-in-out",

          // transition: "transform 0.5s ease-in-out",
          padding: "2rem",
        }}
      >
        {/* <div
      className={`transform transition-all duration-500 ease-in-out fixed top-0 right-0 z-[99999] 
    bg-[#ffffff] flex flex-col items-center lg:p-6 md:p-6 sm:p-4 p-4
    ${showModal ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
  `}
    > */}
        <div className="flex justify-between w-full ">
          <div
            className="text-[#464855]  font-comfortaa text-[21px]  "
            style={{ fontWeight: "400" }}
          >
            Edit Exercise
          </div>
          <button
            onClick={handleClose}
            className="text-[#fa626b] font-comfortaa text-4xl "
            style={{ fontWeight: 700 }}
          >
            <IoCloseSharp size={22} />
          </button>
        </div>

        <div
          className="bg-[#fff] w-full rounded mt-5  p-6"
          style={{
            minHeight: "450px",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="grid grid-cols-12 space-x-8">
            {/* Left Section */}
            <div className="col-span-12 lg:col-span-8">
              <div
                className={`border-2 border-dashed border-[#6967ce] bg-[#f4f5fa] flex items-center justify-center cursor-pointer max-w-[640px] aspect-[16/9] mx-auto`}
                onClick={() =>
                  !videoSrc ? fileInputRef.current?.click() : null
                }
              >
                {!videoSrc ? (
                  <div
                    className={`text-gray-500 flex flex-col gap-0.5 items-center justify-center`}
                  >
                    <FiUploadCloud size={70} color="#6967ce" />
                    <p className="text-center font-comfortaa text-[18px] text-[#464855] font-normal mx-2">
                      Select a Media Files
                    </p>
                  </div>
                ) : (
                  <video
                    src={videoSrc}
                    controls
                    autoPlay
                    className={`aspect-[16/9]`}
                  />
                )}
              </div>

              {!videoSrc && (
                <p className="font-muli text-[14px] mt-1 mb-6 text-[#6b6f80] text-center m-auto max-w-[640px]">
                  Please select maximum video size of 10 mb.
                </p>
              )}

              {videoSrc && (
                <div className={`flex justify-end mt-3 mx-auto max-w-[800px]`}>
                  <button
                    className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                    onClick={handleRemoveVideo}
                  >
                    <RxCross2 size={16} /> Remove Video
                  </button>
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
            <div className="col-span-12 lg:col-span-4 text-[#2b335e]">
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
              </div>
            </div>
          </div>

          {thumbnails.length > 0 && (
            <Carousel
              opts={{
                align: "start",
                loop: false,
              }}
              className="mt-6"
            >
              <CarouselContent className="flex-nowrap">
                {thumbnails.map((thumb, index) => (
                  <CarouselItem key={index} className="flex-none">
                    <img
                      src={thumb.imageSrc}
                      alt={`Thumbnail ${index}`}
                      className="w-[140px] h-auto aspect-[1/1] border-1 rounded border-black p-1 object-cover cursor-pointer"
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

          {thumbnails.length > 0 && (
            <div className="flex justify-center items-center text-center mt-5 font-comfortaa font-bold text-[18.2px] text-[#464855]">
              Select a Thumbnail image from generated thumbnails
            </div>
          )}

          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit(onValid)}
          >
            <div className="w-1/2">
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400", marginTop: 15 }}
              >
                Exercise Name<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <Input
                id="username"
                type="text"
                {...register("exerciseName", validationRules.exerciseName)}
                placeholder="Exercise Name"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
              />

              {errors.exerciseName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.exerciseName.message}
                </p>
              )}
            </div>
            <div className="mt-8">
              <Button
                type="submit"
                className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded`}
              >
                Update
                <LiaCheckSolid />
              </Button>

              <Button
                type="submit"
                onClick={handleClose}
                className={` !px-6 !py-6 ml-1 gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                 focus:shadow-none hover:bg-[#FA626B] font-muli   rounded`}
              >
                Cancel
                <RxCross2 />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
