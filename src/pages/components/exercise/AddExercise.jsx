import React, { useState } from "react";
import thumbnail from "../../../assets/thumbnail.png";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { FiUploadCloud } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import Select, { components } from "react-select";
import makeAnimated from "react-select/animated";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { LiaCheckSolid } from "react-icons/lia";

export default function AddExercise() {
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [selectedStatus, setSelectedStatus] = useState("Active");
  const [selectedNotification, setSelectedNotification] = useState("No");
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
      <div
        className="bg-[#fff] rounded shadow-xl p-6 -mt-10 mx-6 flex flex-col md:justify-between lg:justify-between sm:flex-row"
        style={{ minHeight: "450px" }}
      >
        {/* Upload Box */}
        <div
          className="flex-1 border-2 border-dashed 
      border-[#6967ce]  bg-gray-50 p-12  flex flex-col items-center justify-center text-center sm:mr-6"
        >
          <FiUploadCloud size={60} color="#6967ce" />
          <div
            className="text-[#464855] font-comfortaa "
            style={{ fontSize: "21.12px", fontWeight: "400" }}
          >
            Select a Media Files
          </div>
        </div>

        {/* Thumbnail Preview */}
        <div className="flex flex-col  items-start  md:ml-6 lg:ml-6 ">
          <div
            className="text-[#464855] font-comfortaa "
            style={{ fontWeight: "700", fontSize: "20.8px", marginTop: "20px" }}
          >
            Thumbnail Image
          </div>
          <div className="p-1 border border-[#626e82] rounded bg-[#f9fafd]  sm:w-52 lg:w-72 md:w-52 mt-2">
            <img
              src={thumbnail}
              alt="Thumbnail"
              className="h-full w-full object-cover rounded"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#fff] rounded shadow-xl  p-6 my-5  mx-6 ">
        <div className="grid grid-cols-12 gap-x-12 gap-y-4">
          <div className="col-span-12 lg:col-span-5">
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Exercise Name<span className="text-red-500 ml-1.5">*</span>
              </div>
              <Input
                id="username"
                type="text"
                placeholder="Exercise Name"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
              />
            </div>

            <div className="  mt-4 " />

            <div>
              <div
                className="text-[#2b335e] font-muli "
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Description{" "}
              </div>
              <textarea
                id="description"
                placeholder=""
                className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
    text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
    resize-none overflow-y-auto h-12"
                rows={3} // Start with 3 lines of height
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Level<span className="text-red-500 ml-1.5">*</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-2">
                {["Basic", "Moderate", "Advance", "All Levels"].map((level) => (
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
                ))}
              </div>
            </div>
            <div className="mt-4 " />

            <div className="mt-4" />
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Access Level<span className="text-red-500 ml-1.5">*</span>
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
              style={{ fontSize: "18.8px", fontWeight: "400" }}
            >
              Status<span className="text-red-500 ml-1.5">*</span>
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
              style={{ fontSize: "18.8px", fontWeight: "400" }}
            >
              Allow Notification?<span className="text-red-500 ml-1.5">*</span>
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
          <div className="col-span-12 lg:col-span-3">
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Category<span className="text-red-500 ml-1.5">*</span>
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
                  placeholder=""
                  options={options}
                  isMulti
                  styles={customStyles}
                  menuPlacement="auto"
                />
              </div>
            </div>
            <div className="mt-4 " />
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Equipment<span className="text-red-500 ml-1.5">*</span>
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
                  placeholder=""
                  options={equipment}
                  isMulti
                  styles={customStyles}
                  menuPlacement="auto"
                />
              </div>
            </div>
            <div className="mt-4 " />
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Body Part<span className="text-red-500 ml-1.5">*</span>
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
                  placeholder=""
                  options={equipment}
                  isMulti
                  styles={customStyles}
                  menuPlacement="auto"
                />
              </div>
            </div>
            <div className="mt-4 " />
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Tag<span className="text-red-500 ml-1.5">*</span>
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
                  placeholder=""
                  options={equipment}
                  isMulti
                  styles={customStyles}
                  menuPlacement="auto"
                />
              </div>
            </div>
            <div className="mt-4" />
            <div className="mb-16" />
          </div>
        </div>
      </div>
    </div>
  );
}
