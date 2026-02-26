import React, { useRef, useState } from "react";
import thumbnail from "../../../../assets/thumbnail.png";
import { FiUploadCloud } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { LiaCheckSolid } from "react-icons/lia";
import CustomSelect from "../../common/CustomSelect";
import {
  addVideoStream,
  editVideoStream,
  getVideoCategory,
} from "@/services/APIClient";
import { Controller, useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { SETTINGS } from "@/utils/statusCodes";
import { useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import toastr from "toastr";
import { useLocation, useNavigate } from "react-router-dom";
import { formatDuration } from "@/helper/functions";

export default function AddVideo() {
  const navigate = useNavigate();

  const {
    register: registerExercise,
    handleSubmit: handleSaveExercise,
    control: controlExercise,
    setValue: setExerciseValue,
    formState: { errors: addExerciseErrors },
  } = useForm();

  const location = useLocation();

  const [isWorkout, setIsWorkout] = useState("Yes");
  const [categoryOptions, setCategoryOptions] = useState([]);

  const fileInputRef = useRef(null);
  const fileInputThumbRef = useRef(null);

  const [videoSrc, setVideoSrc] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [videoDuration, setVideoDuration] = useState("");
  const [thumbSrc, setThumbSrc] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbnails, setThumbnails] = useState([]);

  useEffect(() => {
    if (location.state) {
      const data = location.state;

      setExerciseValue("exerciseName", data.vExerciseName);
      setExerciseValue("description", data.vDescription);

      var selectedCatIds = data.vExerciseCategory.split(",");
      var selectedCatOptions = categoryOptions.filter((option) =>
        selectedCatIds.includes(option.value)
      );

      setExerciseValue("category", selectedCatOptions);

      setVideoSrc(data.vVideo);
      setThumbSrc(data.vImage);
    } else {
      setExerciseValue("category", []);
      handleRemoveVideo();
    }
  }, [location.state, categoryOptions]);

  useEffect(() => {
    if (thumbnails.length) {
      setThumbSrc(thumbnails[0].imageSrc);
      setThumbFile(thumbnails[0].file);
    }
  }, [thumbnails]);

  //get options data list api call
  useEffect(() => {
    getCategoryData();
  }, []);

  //get exercise category
  const getCategoryData = async () => {
    let params = { limit: "", offset: "" };

    try {
      const response = await getVideoCategory(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.listing;

        const categoryList = responseData.map((item) => ({
          label: item.vCategoryName,
          value: item.iStreamVideoCategoryId,
        }));

        setCategoryOptions(categoryList);
      }
    } catch (error) {}
  };

  const handleIsWorkoutChange = (e) => {
    setIsWorkout(e.target.value);
  };

  const onSubmit = async (data) => {
    if (!videoSrc) {
      toastr.error("Please select Video.");
      return;
    }

    const { videoTitle, subTitle, category, videoDescription } = data;

    const formData = new FormData();

    location.state && formData.append("videoID", location.state.iExercisesId);

    formData.append("videoTitle", videoTitle);
    formData.append("videoSubTitle", subTitle);
    formData.append(
      "videoCategory",
      category.map((item) => item.value).join(",")
    );
    formData.append("isWorkout", isWorkout);
    formData.append("video", videoFile);
    formData.append("videoDuration", formatDuration(videoDuration));
    formData.append("finalImage", thumbFile);
    formData.append("browseImage", "");
    formData.append("videoDescription", videoDescription);

    alert("all done...");
    return;

    try {
      const response = location.state
        ? await editVideoStream(formData)
        : await addVideoStream(formData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        navigate(ROUTES.STREAM_VIDEO_CATEGORY);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleVideoChange = (e, type) => {
    let videoURL;

    // For uploaded file
    if (!type) {
      const file = e?.target?.files?.[0];
      if (!file) return;

      // ✅ Check if file size is greater than 100MB (100 * 1024 * 1024 bytes)
      const MAX_SIZE = 100 * 1024 * 1024;
      if (file.size > MAX_SIZE) {
        toastr.error("File size is too large. Valid size : Less than 100 MB");
        return;
      }

      const nameWithoutExtension = file.name.split(".").slice(0, -1).join(".");
      setExerciseValue("exerciseName", nameWithoutExtension);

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
      setVideoDuration(duration);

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
          // if (thumb) {
          //   setThumbnails((prev) => [...prev, thumb]);
          // }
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

  const onError = (errors) => {
    if (!videoSrc) {
      toastr.error("Video is required.");
      return;
    }
  };

  return (
    <div className="mx-auto">
      {/* <Blocker /> */}
      <div
        className="h-[120px] items-center p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-white font-comfortaa text-[20px] sm:text-[24px]"
          style={{ fontWeight: "700" }}
        >
          {location.state ? "Edit" : "Add"} Video
        </div>
      </div>
      <div className="-mt-6 mx-8 my-8">
        <div className="bg-white p-5 rounded">
          <div className="grid grid-cols-12 space-x-5">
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
                      Select a Media File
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
                <div className="font-comfortaa text-[#464855] text-[18px] font-bold mb-5">
                  Thumbnail Image
                </div>
                <div className="p-1 border border-[#626e82] rounded bg-[#f9fafd] aspect-[1/1]">
                  <img
                    src={thumbSrc || thumbnail}
                    alt="Thumbnail"
                    className="w-full max-w-[270px] object-cover rounded aspect-[1]"
                  />
                </div>

                <div
                  className={`mt-7 gap-2 p-2.5
                  text-[#fff] text-[14px] font-medium bg-[#6967ce] font-muli rounded flex max-w-min cursor-pointer`}
                  onClick={() => fileInputThumbRef.current?.click()}
                >
                  <FiUploadCloud size={18} />
                  <div className="w-max">Choose Thumbnail</div>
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
            <>
              {" "}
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
              <div className="text-center mt-6 text-[18.2px] font-comfortaa font-bold text-[#464855]">
                Select a Thumbnail image from generated thumbnails
              </div>
            </>
          )}
        </div>
      </div>
      <div className="bg-[#fff] rounded shadow-sm p-6 my-8 mx-8">
        <form onSubmit={handleSaveExercise(onSubmit, onError)}>
          <div className="grid grid-cols-12 md:gap-x-12 lg:gap-x-12 gap-y-4">
            <div className="col-span-12 lg:col-span-8">
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Title<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  type="text"
                  placeholder="Enter Title"
                  className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                  {...registerExercise(
                    "videoTitle",
                    validationRules.videoTitle
                  )}
                  onInput={cleanInputSpaces}
                />
                {addExerciseErrors.videoTitle && (
                  <p className="text-red-500 text-sm mt-1">
                    {addExerciseErrors.videoTitle.message}
                  </p>
                )}
              </div>
              <div className="mt-4" />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Subtitle
                </div>
                <Input
                  type="text"
                  placeholder="Enter Subtitle"
                  className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                  {...registerExercise("subTitle")}
                  onInput={cleanInputSpaces}
                />
              </div>
              <div className="mt-4" />
              <div>
                <div className="mt-0">
                  <Controller
                    name="category"
                    control={controlExercise}
                    rules={{
                      required: "Video category is required.",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Category"
                          placeholder="Please Select Category"
                          options={categoryOptions}
                          isMulti
                          hideSelectedOptions={false}
                          isAstrick
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>
              </div>

              <div className="mt-4" />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Is this a workout?
                  <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-4 mt-2">
                  {["Yes", "No"].map((level) => (
                    <label
                      key={level}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                    >
                      <input
                        type="radio"
                        value={level}
                        checked={isWorkout === level}
                        onChange={handleIsWorkoutChange}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4" />
              <div>
                <div
                  className="text-[#2b335e] font-muli "
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Description{" "}
                </div>
                <textarea
                  className="w-full border-[1px] border-[#cacfe7] rounded mt-2 p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none placeholder:text-[#9CA3AF]"
                  id="description"
                  placeholder="Description"
                  rows="4"
                  {...registerExercise(
                    "videoDescription",
                    validationRules.videoDescription
                  )}
                />
                {addExerciseErrors.videoDescription && (
                  <p className="text-red-500 text-sm mt-1">
                    {addExerciseErrors.videoDescription.message}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex mt-3">
            <Button
              type="submit"
              className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded`}
            >
              {location.state ? "Update" : "Save"} <LiaCheckSolid />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
