import React, { useRef, useState } from "react";
import thumbnail from "../../../assets/thumbnail.png";
import { FiUploadCloud } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { LiaCheckSolid } from "react-icons/lia";
import CustomSelect from "../common/CustomSelect";
import {
  addExercise,
  getTagMasters,
  handleFetchBodyPartData,
  handleFetchEquipmentData,
} from "@/services/APIClient";
import { Controller, useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";
import { SETTINGS } from "@/utils/statusCodes";
import { useEffect } from "react";
import { showAlert } from "@/utils/sweetAlert";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function AddExercise() {
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [selectedStatus, setSelectedStatus] = useState("Active");
  const [selectedNotification, setSelectedNotification] = useState("No");

  const [equipmentOptions, setEquipmentOptions] = useState([]);
  const [bodyPartOptions, setBodyPartOptions] = useState([]);
  const [tagOptions, setTagOptions] = useState([]);

  const fileInputRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbSrc, setThumbSrc] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbnails, setThumbnails] = useState([]);

  useEffect(() => {
    if (thumbnails.length) {
      setThumbSrc(thumbnails[0].imageSrc);
      setThumbFile(thumbnails[0].file);
    }
  }, [thumbnails]);

  //get equipment list api call
  useEffect(() => {
    getEquipmentData();
  }, []);

  const getEquipmentData = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await handleFetchEquipmentData(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.listing;

        const equipment = responseData.map((item) => ({
          label: item.vEquipmentName,
          value: item.iEquipmentMasterId,
        }));

        setEquipmentOptions(equipment);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  //get bodypart api call
  useEffect(() => {
    getBodyPartData();
  }, []);

  const getBodyPartData = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await handleFetchBodyPartData(params);
      console.log("API Response:", response);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.bodyParts;

        const bodyPart = responseData.map((item) => ({
          label: item.vBodyPartName,
          value: item.iBodypartMasterId,
        }));

        setBodyPartOptions(bodyPart);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  //get Tags api call
  useEffect(() => {
    TagMasters();
  }, []);

  const TagMasters = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await getTagMasters(params);
      console.log("API Response:", response);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.tagList;

        const Tags = responseData.map((item) => ({
          label: item.vTagName,
          value: item.iTagMasterId,
        }));

        setTagOptions(Tags);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };
  const handleAccessLevelChange = (e) => {
    setSelectedAccessLevel(e.target.value);
  };
  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };
  const handleNotificationChange = (e) => {
    setSelectedNotification(e.target.value);
  };
  const {
    register: registerExercise,
    handleSubmit: handleSaveExercise,
    control: controlExercise,
    setValue: setExerciseValue,
    formState: { errors: addExerciseErrors },
  } = useForm();
  const onSubmit = async (data) => {
    console.log("Form data:", data);

    const {
      exerciseName,
      category,
      equipment,
      bodyPart,
      tag,
      selectedLevel,
      selectedAccessLevel,
      selectedStatus,
      description,
    } = data;
    const formData = new FormData();

    formData.append("exerciseName", exerciseName);
    formData.append("exeCategory", category);
    formData.append("equipments", equipment);
    formData.append("bodyarts", bodyPart);
    formData.append("tags", tag);
    formData.append("level", selectedLevel);
    formData.append("accesslevel", selectedAccessLevel);
    formData.append("status", selectedStatus);
    formData.append("notification", selectedNotification);
    formData.append("exeDiscribtion", description || "");

    // try {
    //   const response = await editAdminProfile(formData);
    //   if (response?.settings?.success == SETTINGS.ONE) {
    //     setImageBinary(null);
    //     fetchProfileData();
    //   }
    // } catch (error) {}
  };

  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "fruit", label: "Fruit" },
    { value: "vanilla", label: "Vanilla" },
    { value: "mango", label: "Mango" },
    { value: "strawberry", label: "Strawberry" },
    { value: "darkchocolate", label: "DarkChocolate" },
    { value: "kuafachocolate", label: "KunafaChocolate" },
    { value: "food", label: "Food" },
    { value: "icecake", label: "IceCake" },
  ];
  const equipment = [
    { value: "Abdominal Bench", label: "abdominalBench" },
    { value: "fruit", label: "Fruit" },
    { value: "vanilla", label: "Vanilla" },
    { value: "mango", label: "Mango" },
    { value: "strawberry", label: "Strawberry" },
    { value: "darkchocolate", label: "DarkChocolate" },
    { value: "kuafachocolate", label: "KunafaChocolate" },
    { value: "food", label: "Food" },
    { value: "icecake", label: "IceCake" },
  ];

  const addExerciseData = async () => {
    try {
      const response = await addExercise();
      if (response?.settings?.success == SETTINGS.ONE) {
        const { exerciseName, exeCategory, equipments, bodyarts, tags } =
          response?.data;
        setExerciseValue("exerciseName", exerciseName);
        setExerciseValue("category", exeCategory);
        setExerciseValue("equipment", equipments);
        setExerciseValue("bodyPart", bodyarts);
        setExerciseValue("tag", tags);
        setImageSrc(vImage);
        setImageFile(vImage);
        // dispatch(handlelogin({ ...userInfo, image: vImage }));
      }
    } catch (error) {}
  };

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

  const handleRemoveVideo = () => {
    setVideoSrc(null);
    setThumbSrc(null);
    setThumbnails([]);
  };

  return (
    <div className="mx-auto">
      {/* Header */}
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
          Add Exercise Library
        </div>
      </div>

      {/* Main Content */}
      {/* <div
        className="bg-[#1437e6] p-6 md:p-16 mx-4 md:mx-7 flex flex-col  gap-8 md:gap-20 justify-between w-full"
        style={{ minHeight: "400px" }}
      > */}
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
                    className={`text-gray-500 flex flex-col gap-3 items-center justify-center`}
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
          )}
        </div>
      </div>

      <div className="bg-[#fff] rounded shadow-xl  p-6 my-5  mx-6 ">
        <form onSubmit={handleSaveExercise(onSubmit)}>
          <div className="grid grid-cols-12 md:gap-x-12 lg:gap-x-12 gap-y-4">
            <div className="col-span-12 lg:col-span-5">
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Exercise Name<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  id="username"
                  type="text"
                  placeholder="Exercise Name"
                  className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                  {...registerExercise(
                    "exerciseName",
                    validationRules.exerciseName
                  )}
                  onInput={cleanInputSpaces}
                />
                {addExerciseErrors.exerciseName && (
                  <p className="text-red-500 text-sm mt-1">
                    {addExerciseErrors.exerciseName.message}
                  </p>
                )}
              </div>

              <div className="  mt-4 " />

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
                  placeholder="Enter description"
                  rows="2"
                  {...registerExercise("description")}
                />
                {/* {errors.username && (
          <p className="text-[#fa626b] text-sm mt-1">
            {errors.username.message}
          </p>
        )} */}
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Level<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Basic", "Moderate", "Advance", "All Levels"].map(
                    (level) => (
                      <label
                        key={level}
                        className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                         font-muli"
                      >
                        <input
                          type="radio"
                          value={level}
                          checked={selectedLevel === level}
                          onChange={handleLevelChange}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>{level}</span>
                      </label>
                    )
                  )}
                </div>
              </div>
              <div className="mt-4 " />

              <div className="mt-4" />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Access Level<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-6 mt-2">
                  {["Subscribers", "Free"].map((level) => (
                    <label
                      key={level}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                    >
                      <input
                        type="radio"
                        value={level}
                        checked={selectedAccessLevel === level}
                        onChange={handleAccessLevelChange}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4 " />
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Status<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <div className="flex gap-6 mt-2">
                {["Active", "Inactive"].map((level) => (
                  <label
                    key={level}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
             font-muli"
                  >
                    <input
                      type="radio"
                      value={level}
                      checked={selectedStatus === level}
                      onChange={handleStatusChange}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4" />
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Allow Notification?
                <span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <div className="flex gap-6 mt-2">
                {["Yes", "No"].map((level) => (
                  <label
                    key={level}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                  >
                    <input
                      type="radio"
                      value={level}
                      checked={selectedNotification === level}
                      onChange={handleNotificationChange}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
              <div className="mt-8" />
            </div>

            <div className="col-span-12 lg:col-span-3">
              <div>
                <div className="mt-0">
                  <Controller
                    name="category"
                    control={controlExercise}
                    rules={{
                      required: "Category is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Category"
                          placeholder="Please Select Category"
                          options={options}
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
              <div className="mt-4 " />
              <div>
                <div className="mt-2">
                  <Controller
                    name="equipment"
                    control={controlExercise}
                    rules={{
                      required: "Equipment is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Equipment"
                          placeholder="Please Select Equipment"
                          options={equipmentOptions}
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
              <div className="mt-4 " />

              <div>
                <div className="mt-2">
                  <Controller
                    name="bodyPart"
                    control={controlExercise}
                    rules={{
                      required: "Body Part is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Body Part"
                          placeholder="Please Select Body Part"
                          options={bodyPartOptions}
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
              <div className="mt-4 " />
              <div>
                <div className="mt-2">
                  <Controller
                    name="tag"
                    control={controlExercise}
                    rules={{
                      required: "Tag is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Tag"
                          placeholder="Please Select Tag"
                          options={tagOptions}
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
              <div className="mb-16" />
            </div>
          </div>
          <div>
            <Button
              type="submit"
              className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded`}
            >
              Save
              <LiaCheckSolid />
            </Button>

            <Button
              type="submit"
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
  );
}
