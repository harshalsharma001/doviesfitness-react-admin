import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Select, { components } from "react-select";
import makeAnimated from "react-select/animated";
import React, { useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { HiOutlinePlusSm } from "react-icons/hi";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Controller, set, useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import CustomSelect from "../common/CustomSelect";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { AiOutlineCloseCircle } from "react-icons/ai";
import CustomSelectTime from "../common/CustomSelectTime";
import CropperModal from "../common/CropperModal";
import { showAlert } from "@/utils/sweetAlert";

export default function AddWorkout() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    setIsDialogOpen(true);
    console.log("Form data:", data);
  };
  const debounceTimeout = useRef(null);
  const [selectedImageAs, setSelectedImageAs] = useState("Image");
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [displayNewsFeed, setDisplayNewsFeed] = useState("No");
  const [displayTag, setDisplayTag] = useState("No");
  const [allowNotification, setAllowNotification] = useState("Yes");
  const [status, setStatus] = useState("Active");
  const [selectedWorkoutType, setSelectedWorkoutType] =
    useState("Follow along");
  const numbers = Array.from({ length: 201 }, (_, i) => ({
    value: i.toString(),
    label: i.toString(),
  }));
  const defaultValue = numbers.find((item) => item.value === "10");
  const defaultValue1 = numbers.find((item) => item.value === "04");
  const defaultValue2 = numbers.find((item) => item.value === "10");
  const defaultValue3 = numbers.find((item) => item.value === "12");
  const [color, setColor] = useState("#d8a6e5");

  const [selectedMinutes, setSelectedMinutes] = useState({
    value: 0,
    label: "00 Min",
  });
  const [selectedSeconds, setSelectedSeconds] = useState({
    value: "30",
    label: "30 Sec",
  });
  const [selectedNumbers, setSelectedNumbers] = useState(defaultValue);
  const [selectedMinutes1, setSelectedMinutes1] = useState({
    value: 0,
    label: "00 Min",
  });
  const [selectedSeconds1, setSelectedSeconds1] = useState({
    value: "30",
    label: "30 Sec",
  });
  const [selectedHours, setSelectedHours] = useState({
    value: "00",
    label: "00 Hour",
  });
  const [selectedMinutes2, setSelectedMinutes2] = useState({
    value: 0,
    label: "30 Min",
  });
  const [selectedNumbers1, setSelectedNumbers1] = useState(defaultValue2);
  const [selectedNumbers2, setSelectedNumbers2] = useState(defaultValue2);
  const [selectedNumbers3, setSelectedNumbers3] = useState(defaultValue3);

  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  const handleSelectedImageAsChange = (e) => {
    setSelectedImageAs(e.target.value);
  };

  const minutes = Array.from({ length: 60 }, (_, i) => ({
    value: i,
    label: i.toString().padStart(2, "0") + " Min",
  }));

  const seconds = Array.from({ length: 60 }, (_, i) => ({
    value: i.toString().padStart(2, "0"),
    label: i.toString().padStart(2, "0") + " Sec",
  }));

  const hours = Array.from({ length: 60 }, (_, i) => ({
    value: i.toString().padStart(2, "0"),
    label: i.toString().padStart(2, "0") + " Hour",
  }));

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };
  const handleAccessLevelChange = (e) => {
    setSelectedAccessLevel(e.target.value);
  };
  const handleDisplayNewsFeed = (e) => {
    setDisplayNewsFeed(e.target.value);
  };
  const handleDisplayTag = (e) => {
    setDisplayTag(e.target.value);
  };
  const handleAllowNotification = (e) => {
    setAllowNotification(e.target.value);
  };
  const handleStatus = (e) => {
    setStatus(e.target.value);
  };
  const handleSelectedWorkoutType = (e) => {
    setSelectedWorkoutType(e.target.value);
  };
  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <MdOutlineArrowDropDown className="text-[#464855]" size={25} />
      </components.DropdownIndicator>
    );
  };
  const customStyles = {
    control: (base, state) => ({
      ...base,
      boxShadow: "none",
      borderColor: state.isFocused ? "#cacfe7" : base.borderColor,
      "&:hover": {
        borderColor: "#cacfe7",
      },
      padding: "none",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#E0E0E0" : "white",
      color: state.isFocused ? "#424242" : "#6B6F80",
      cursor: "pointer",
    }),
    menu: (base) => ({
      ...base,
      border: "1px solid #6B6F80",
      borderRadius: "4px",
      padding: "4px 0",
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#000000",
      borderRadius: "6px",
      border: "1.5px solid #6967ce",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "#FFFFFF",
      fontWeight: "600",
      padding: "6px 6px",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "#FFFFFF",
      ":hover": {
        backgroundColor: "#000000",
        color: "white",
        borderRadius: "6px",
      },
    }),
  };
  const animatedComponents = makeAnimated();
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

  const handleColorChange = (e) => {
    const value = e.target.value;

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      setColor(value);
    }, 5); // adjust delay as needed
  };

  const onError = (errors) => {
    if (!imageFile) {
      showAlert({
        title: "error",
        text: "Please Select Image",
        icon: "error",
      });
    }
    // console.log(errors, "errors");
  };

  const handleImageChange = (event) => {
    const fileInput = event.target;
    const file = fileInput.files[0];

    if (file) {
      const fileUrl = URL.createObjectURL(file);

      // Run only in the browser
      if (typeof window !== "undefined") {
        const img = document.createElement("img");
        img.src = fileUrl;

        img.onload = () => {
          const { width, height } = img;

          // Validate image dimensions
          if (width < 768 || height < 1024) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 768 X 1024 dimensions image.",
              icon: "error",
            });

            setShowCropper({
              show: false,
              imageSrc: "",
            });
            fileInput.value = "";
            return;
          }

          // Set the image for cropping or further processing
          setShowCropper({
            show: true,
            imageSrc: fileUrl,
          });

          // Reset file input value to allow reselecting the same file
          fileInput.value = "";
        };

        img.onerror = () => {
          fileInput.value = "";
        };
      }
    } else {
      fileInput.value = "";
    }
  };

  const handleCropDone = async (file, url) => {
    setImageSrc(url);
    setImageFile(file);
    setShowCropper(() => ({
      show: false,
      imageSrc: "",
    }));
  };
  const handleRemoveImage = () => {
    setImageSrc(null);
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
          className="text-white font-comfortaa text-[18px] sm:text-[24px]"
          style={{ fontWeight: "700" }}
        >
          Add Workout
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <div className="grid grid-cols-12 gap-y-4">
          <div className="flex flex-col col-span-12 lg:col-span-8 relative ">
            <div
              className="bg-[#FFFFFF] rounded  p-6 -mt-8 mx-8  flex-col flex-1 "
              style={{
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="flex-col gap-6 flex-wrap mt-2 ">
                <div className="flex">
                  <div>
                    <div
                      className="text-[#000000] font-muli"
                      style={{ fontSize: "18px", fontWeight: "400" }}
                    >
                      Image As<span className="text-[#FA626B] ml-1.5">*</span>
                    </div>
                    {/* Radio option */}

                    <div className="flex gap-6 flex-wrap mt-2 ">
                      <label className="flex items-center space-x-2 cursor-pointer text-[#2b335e] text-[14px] font-normal font-muli">
                        <input
                          type="radio"
                          value="Image"
                          checked={selectedImageAs === "Image"}
                          onChange={handleSelectedImageAsChange}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>Image</span>
                      </label>

                      <label className="flex items-center space-x-2 cursor-pointer text-[#2b335e] text-[14px] font-normal font-muli">
                        <input
                          type="radio"
                          value="Color Picker"
                          checked={selectedImageAs === "Color Picker"}
                          onChange={handleSelectedImageAsChange}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>Color Picker</span>
                      </label>
                    </div>
                  </div>
                  <div className="">
                    {selectedImageAs === "Color Picker" && (
                      <input
                        type="color"
                        value={color}
                        onChange={handleColorChange}
                        className="h-17 w-20 rounded border-[#babfc7] focus:border-[#6967ce] border p-2 ml-10"
                      />
                    )}
                  </div>
                </div>
              </div>
              {selectedImageAs === "Image" && (
                <>
                  <div className="flex justify-center items-center ">
                    <div
                      className="aspect-[3/4] w-full max-w-[400px] border-2 border-dashed bg-[#f4f5fa] border-[#6967ce]  mt-4 flex flex-col items-center justify-center text-center cursor-pointer"
                      style={{ minHeight: "500px" }}
                      onClick={() =>
                        !imageSrc ? fileInputRef.current?.click() : null
                      }
                    >
                      {!imageSrc ? (
                        <div>
                          <FiUploadCloud size={65} color="#6967ce" />
                        </div>
                      ) : (
                        <img src={imageSrc} alt="loading" />
                      )}

                      {/* Hidden file input */}
                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        style={{ display: "none" }}
                      />
                    </div>
                  </div>

                  {imageSrc ? (
                    <div className="flex justify-end mt-3 max-w-[400px] m-auto">
                      <button
                        className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                        onClick={handleRemoveImage}
                      >
                        <RxCross2 size={16} /> Remove Image
                      </button>
                    </div>
                  ) : (
                    <div
                      className="text-[#6B6F80] font-muli flex items-center justify-center mt-2"
                      style={{ fontSize: "12px", fontWeight: 400 }}
                    >
                      Please upload at least 768 X 1024 dimensions image.
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div
            className="col-span-12 lg:col-span-4 "
            // style={{ position: "fixed", right: 20 }}
          >
            <div className="lg:w-[256px] lg:fixed mx-8 lg:mx-0 ">
              <div
                className="  border-l p-5 lg:mr-8 bg-[#ffffff]  lg:-mt-8 rounded "
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                  minHeight: "40px",
                }}
              >
                <div className="flex justify-between gap-1 items-center">
                  <div
                    className="text-[#464855] font-comfortaa text-[18px]"
                    style={{ fontWeight: 700 }}
                  >
                    Add Exercises
                  </div>

                  <Button
                    type="submit"
                    className={` !px-3 !py-2  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F]  rounded`}
                  >
                    <HiOutlinePlusSm />
                  </Button>
                </div>
              </div>
              <div
                className="  border-l p-6 lg:mr-8 bg-[#FFFFFF]  mt-6 rounded flex flex-col items-center "
                style={{
                  minHeight: "150px",
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <Button
                  type="submit"
                  className={` !px-5 !py-5.5 !w-25 gap-2
                              text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                            focus:shadow-none hover:bg-[#5ED84F] font-muli rounded`}
                >
                  Save
                  <LiaCheckSolid />
                </Button>

                <Button
                  type="button"
                  className={` !px-5 !py-5.5 !w-25 ml-1 gap-2 mt-2.5
                              text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                             focus:shadow-none hover:bg-[#FA626B] font-muli rounded`}
                >
                  Cancel
                  <RxCross2 />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col col-span-12 lg:col-span-8 relative ">
            <div
              className="bg-[#FFFFFF] rounded  p-6 mt-6 mx-8  flex-col flex-1 "
              style={{
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              {" "}
              <div
                className="text-[#464855] font-comfortaa"
                style={{ fontWeight: 700, fontSize: "28px" }}
              >
                Create Workout
              </div>
              <div>
                <div
                  className="text-[#2b335e] font-muli mt-8"
                  style={{ fontSize: "18.8px", fontWeight: "400" }}
                >
                  Workout Name<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  id="workoutname"
                  type="text"
                  placeholder="Workout Name"
                  className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                  {...register("workoutname", validationRules.workoutName)}
                />
                {errors.workoutname && (
                  <p className="text-[#FF0000] text-sm mt-1">
                    {errors.workoutname.message}
                  </p>
                )}
              </div>
              <div className="  mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli "
                  style={{ fontSize: "18.8px", fontWeight: "400" }}
                >
                  Overview{" "}
                </div>

                <textarea
                  id="Overview"
                  placeholder="Overview"
                  className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
              text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
              min-h-[60px]"
                  rows="4"
                />
                {/* {errors.username && (
<p className="text-[#fa626b] text-sm mt-1">
{errors.username.message}
</p>
)} */}
              </div>
              <div className="mt-4 " />
              <Controller
                name="goodFor"
                control={control}
                rules={{ required: "Please select good for" }}
                render={({ field }) => (
                  <CustomSelect
                    label="Good For"
                    placeholder="Please select good for"
                    isMulti
                    isAstrick
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.goodFor && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.goodFor.message}
                </p>
              )}
              <div className="mt-4 " />
              <Controller
                name="equipment"
                control={control}
                rules={{ required: "Please select equipment" }}
                render={({ field }) => (
                  <CustomSelect
                    label="Equipment"
                    placeholder="Please select equipment"
                    isMulti
                    isAstrick
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.equipment && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.equipment.message}
                </p>
              )}
              <div className="mt-4 " />
              <Controller
                name="workoutGroup"
                control={control}
                rules={{ required: "Please select workout group" }}
                render={({ field, fieldState }) => (
                  <div>
                    <CustomSelect
                      label="Workout Group"
                      placeholder="Please select workout group"
                      isMulti
                      isAstrick
                      options={field.value?.length >= 1 ? [] : options}
                      value={field.value}
                      onChange={(selectedOptions) => {
                        const selected = Array.isArray(selectedOptions)
                          ? selectedOptions.slice(0, 1)
                          : [selectedOptions];
                        field.onChange(selected);
                      }}
                      noOptionsMessage={() =>
                        field.value?.length >= 1
                          ? "You can select only 1 item"
                          : "No options"
                      }
                    />

                    {/* Show error message here */}
                    {fieldState.error && (
                      <p className="text-sm text-red-500 mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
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
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Access Level<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Subscribers", "Free"].map((accessLevel) => (
                    <label
                      key={accessLevel}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                    >
                      <input
                        type="radio"
                        value={accessLevel}
                        checked={selectedAccessLevel === accessLevel}
                        onChange={handleAccessLevelChange}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{accessLevel}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Display in News feed?
                  <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Yes", "No"].map((DisplayFeed) => (
                    <label
                      key={DisplayFeed}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                    >
                      <input
                        type="radio"
                        value={DisplayFeed}
                        checked={displayNewsFeed === DisplayFeed}
                        onChange={handleDisplayNewsFeed}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{DisplayFeed}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Display New Tag?
                  <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Yes", "No"].map((DisplayTag) => (
                    <label
                      key={DisplayTag}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                    >
                      <input
                        type="radio"
                        value={DisplayTag}
                        checked={displayTag === DisplayTag}
                        onChange={handleDisplayTag}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{DisplayTag}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Allow Notification?
                  <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Yes", "No"].map((Notification) => (
                    <label
                      key={Notification}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                       font-muli"
                    >
                      <input
                        type="radio"
                        value={Notification}
                        checked={allowNotification === Notification}
                        onChange={handleAllowNotification}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{Notification}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Status
                  <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Active", "Inactive"].map((Status) => (
                    <label
                      key={Status}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                    >
                      <input
                        type="radio"
                        value={Status}
                        checked={status === Status}
                        onChange={handleStatus}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{Status}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Allowed Users
                </div>
                <div className="mt-2">
                  <Select
                    closeMenuOnSelect={true}
                    components={{
                      ...animatedComponents,
                      DropdownIndicator,
                      ClearIndicator: null,
                      IndicatorSeparator: null,
                    }}
                    placeholder="Search for users"
                    options={options}
                    isMulti
                    styles={customStyles}
                    menuPlacement="auto"
                  />
                </div>
              </div>
              <div className="mt-4 " />
              <Controller
                name="createdBy"
                control={control}
                rules={{ required: "Please select created by" }}
                render={({ field }) => (
                  <CustomSelect
                    label="Created By"
                    isAstrick
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.createdBy && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.createdBy.message}
                </p>
              )}
              <div className="mt-4 " />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18px", fontWeight: "400" }}
                >
                  Notes
                </div>
                <textarea
                  id="Notes"
                  placeholder="Notes"
                  className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
                 text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
                  min-h-[60px]"
                  rows={3} // Start with 3 lines of height
                />
                {/* {errors.username && (
               <p className="text-[#fa626b] text-sm mt-1">
             {errors.username.message}
            </p>
           )} */}
              </div>
            </div>
            <div
              className="bg-[#FFFFFF] rounded  py-6 mt-6 mx-8  flex-col flex-1 "
              style={{
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div
                className="text-[#2B335E] font-comfortaa mx-6"
                style={{ fontWeight: 900, fontSize: "18px" }}
              >
                Default setting for follow along workout
              </div>

              <div className=" h-px bg-gray-300 my-4 mx-6" />

              <div className="flex justify-between items-center my-3 mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select Time For All Timer Exercises
                </div>
                <div className="flex justify-between items-center ">
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={minutes}
                    value={selectedMinutes}
                    onChange={(option) => setSelectedMinutes(option)}
                    hideSelectedOptions={false}
                  />
                  <div className="ml-3" />
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={seconds}
                    value={selectedSeconds}
                    onChange={(option) => setSelectedSeconds(option)}
                    hideSelectedOptions={false}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center my-3 mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select number of repitition for Reps exercises
                </div>
                <div className="flex justify-between items-center">
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={numbers}
                    value={selectedNumbers}
                    onChange={(option) => setSelectedNumbers(option)}
                    hideSelectedOptions={false}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center my-3  mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select time you want to finish each Reps exercises
                </div>
                <div className="flex justify-between items-center ">
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={minutes}
                    value={selectedMinutes1}
                    onChange={(option) => setSelectedMinutes1(option)}
                    hideSelectedOptions={false}
                  />
                  <div className="ml-3" />
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={seconds}
                    value={selectedSeconds1}
                    onChange={(option) => setSelectedSeconds1(option)}
                    hideSelectedOptions={false}
                  />
                </div>
              </div>
              <div className="w-full h-px bg-gray-300 my-4" />
              <div
                className="text-[#2B335E] font-comfortaa  mx-6 "
                style={{ fontWeight: 900, fontSize: "18px" }}
              >
                Default setting for sets and reps workout
              </div>
              <div className=" h-px bg-gray-300 my-4 mx-8" />
              <div className="flex justify-between items-center my-3 mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select total workout time for Set and Reps
                </div>
                <div className="flex justify-between items-center ">
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={hours}
                    value={selectedHours}
                    onChange={(option) => setSelectedHours(option)}
                    hideSelectedOptions={false}
                  />
                  <div className="ml-3" />
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={minutes}
                    value={selectedMinutes2}
                    onChange={(option) => setSelectedMinutes2(option)}
                    hideSelectedOptions={false}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center my-3 mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select number of set for each exercise
                </div>

                <CustomSelectTime
                  label=""
                  placeholder=""
                  options={numbers}
                  value={selectedNumbers1}
                  onChange={(option) => setSelectedNumbers1(option)}
                  hideSelectedOptions={false}
                />
              </div>
              <div className="flex justify-between items-center my-3 mx-6">
                <div
                  className="text-[#2b335E] font-muli"
                  style={{ fontSize: "16px", fontWeight: 400 }}
                >
                  Select target reps or reps range
                </div>
                <div className="flex justify-between items-center ">
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={numbers}
                    value={selectedNumbers2}
                    onChange={(option) => setSelectedNumbers2(option)}
                    hideSelectedOptions={false}
                  />
                  <div className="ml-3" />
                  <CustomSelectTime
                    label=""
                    placeholder=""
                    options={numbers}
                    value={selectedNumbers3}
                    onChange={(option) => setSelectedNumbers3(option)}
                    hideSelectedOptions={false}
                  />
                </div>
              </div>
              <div className="w-full h-px bg-gray-300 my-4" />
              <div
                className="text-[#2b335e] font-muli mx-6"
                style={{ fontSize: "18px", fontWeight: "400" }}
              >
                Workout type<span className="text-[#FA626B] ml-1.5">*</span>
              </div>

              <div className="flex gap-2 mt-2 mx-6">
                {["Follow along", "Set and Reps"].map((workoutType) => (
                  <label
                    key={workoutType}
                    className="flex items-center space-x-1 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                  >
                    <input
                      type="radio"
                      value={workoutType}
                      checked={selectedWorkoutType === workoutType}
                      onChange={handleSelectedWorkoutType}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{workoutType}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogPortal>
              <DialogOverlay
                onClick={(e) => e.stopPropagation()}
                className="bg-black/50 fixed inset-0"
              />
              <DialogContent
                className="sm:max-w-min rounded-md p-6 
              bg-white text-[#2b335e] items-center font-muli [&>button]:hidden"
                onInteractOutside={(e) => {
                  e.preventDefault();
                }}
              >
                <DialogHeader className="flex flex-col items-center gap-2">
                  <AiOutlineCloseCircle className=" text-[#F27474] w-30 h-30 mt-2" />

                  <DialogTitle
                    className="text-[30px] text-[#575757] font-comfortaa mt-2"
                    style={{ fontWeight: "600" }}
                  >
                    Error
                  </DialogTitle>
                  <DialogDescription
                    className="text-[16px] text-[#797979]  font-muli  text-center mt-2"
                    style={{ fontWeight: 300 }}
                  >
                    Please Select Exercise
                  </DialogDescription>
                </DialogHeader>

                <DialogFooter className="mx-40 mt-2">
                  <button
                    onClick={() => setIsDialogOpen(false)}
                    className="px-8 py-2.5  bg-[#8CD4F5] text-white rounded  "
                    style={{ fontSize: 17, fontWeight: 600 }}
                  >
                    OK
                  </button>
                </DialogFooter>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </div>
      </form>

      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={3 / 4}
      />
    </div>
  );
}
