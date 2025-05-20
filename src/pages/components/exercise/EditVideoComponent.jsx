import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import thumbnail from "../../../assets/thumbnail.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function EditVideoComponent() {
  const [options, setOptions] = useState({
    type: "full",
    allowComment: "Yes",
    newTag: "Yes",
    allowNotification: "Yes",
    featured: "Yes",
  });

  useEffect(() => {
    setThumbSrc(null);
  }, [options.type]);

  const fileInputRef = useRef(null);
  const fileInputThumbRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(null);
  const [thumbSrc, setThumbSrc] = useState(null);
  const [thumbnails, setThumbnails] = useState([]);

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const videoURL = URL.createObjectURL(file);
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

      const generateThumbnail = (time) =>
        new Promise((resolve) => {
          video.currentTime = time;
          video.onseeked = () => {
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/png"));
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

  return (
    <div>
      <div className="-mt-6 lg:mx-8 md:mx-8 sm:mx-1 my-8">
        <div className="bg-[#FFFFFF] p-5 rounded">
          <div className="grid grid-cols-12 space-x-5">
            {/* Left Section */}
            <div className="col-span-12 lg:col-span-8">
              <div
                className={`flex-1 border-2 border-dashed 
                    ${
                      !videoSrc ? "border-[#6967ce]" : "border-transparent"
                    } bg-gray-50 lg:p-12 md:p-12 sm:p-6 flex flex-col items-center justify-center text-center   ${
                  !videoSrc ? "max-w-[670px]" : "max-w-[800px]"
                } aspect-[16/9]
                      mx-auto`}
                onClick={() =>
                  !videoSrc ? fileInputRef.current?.click() : null
                }
              >
                {!videoSrc ? (
                  <div
                    className={`text-gray-500 flex flex-col gap-3 items-center justify-center`}
                  >
                    <FiUploadCloud size={60} color="#6967ce" />
                    <div
                      className="text-[#464855] font-comfortaa "
                      style={{ fontSize: "21.12px", fontWeight: "400" }}
                    >
                      Select a Media Files
                    </div>
                  </div>
                ) : (
                  <>
                    <video
                      src={videoSrc}
                      controls
                      autoPlay
                      className={`aspect-[16/9] `}
                    />
                    <div
                      className="text-[#6B6F80] font-muli flex items-center mt-2"
                      style={{ fontSize: "15px", fontWeight: 400 }}
                    >
                      Please select maximum video size of 10 mb.
                    </div>
                    {videoSrc && (
                      <>
                        <div
                          className="flex lg:justify-end  md:justify-end sm:justify-center  mt-5 w-full  max-w-[800px] mx-auto gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                            onClick={handleRemoveVideo}
                          >
                            <RxCross2 size={16} /> Remove Video
                          </button>

                          <button className="bg-[#fa626b] text-white px-2.5 py-1 ml-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end">
                            <RxCross2 size={16} /> Get Thumb
                          </button>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>

              {/* Hidden file input */}
              <input
                type="file"
                accept="video/*"
                ref={fileInputRef}
                onChange={handleVideoChange}
                style={{ display: "none" }}
              />
            </div>

            {/* Right Section */}
            <div className="col-span-12 lg:col-span-4 text-[#2b335e] sm:mt-13 lg:mt-0.5 md:mt-13 mt-13">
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

          {/* Thumbnail Preview */}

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
                      src={thumb}
                      alt={`Thumbnail ${index}`}
                      className="w-[110px] h-auto aspect-[1/1] border-1 rounded border-black p-0.5 object-cover cursor-pointer"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-[-16px] bg-[#9872f4] text-white hover:!bg-[#9872f4] data-[disabled=true]:hidden" />
              <CarouselNext className="right-[-16px] bg-[#9872f4] text-white hover:!bg-[#9872f4]" />
            </Carousel>
          )}

          <div className="flex flex-col justify-center items-center text-center gap-3 mt-5 font-comfortaa font-bold text-[18.2px] text-[#464855]">
            <div>
              {thumbnails.length} Select a poster image from generated
              thumbnails
            </div>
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
      </div>
    </div>
  );
}
