import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Select, { components } from "react-select";
import makeAnimated from "react-select/animated";
import React, { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { HiOutlinePlusSm } from "react-icons/hi";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { set } from "react-hook-form";
import CustomSelect from "../common/CustomSelect";
import CustomSelectTime from "../common/CustomSelectTime";

export default function AddWorkout() {
  const [selectedImageAs, setSelectedImageAs] = useState("Image");
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [displayNewsFeed, setDisplayNewsFeed] = useState("No");
  const [displayTag, setDisplayTag] = useState("No");
  const [allowNotification, setAllowNotification] = useState("Yes");
  const [status, setStatus] = useState("Active");
  const [selectedWorkoutType, setSelectedWorkoutType] =
    useState("Follow along");
  const handleSelectedImageAsChange = (e) => {
    setSelectedImageAs(e.target.value);
  };
  const numbers = Array.from({ length: 201 }, (_, i) => ({
    value: i.toString(),
    label: i.toString(),
  }));

  const minutes = [
    { value: 0, label: "00Min" },
    { value: 1, label: "01Min" },
    { value: 2, label: "02Min" },
    { value: 3, label: "03Min" },
    { value: 4, label: "04Min" },
    { value: 5, label: "05Min" },
    { value: 6, label: "06Min" },
    { value: 7, label: "07Min" },
    { value: 8, label: "08Min" },
    { value: 9, label: "09Min" },
    { value: 10, label: "10Min" },
    { value: 11, label: "11Min" },
    { value: 12, label: "12Min" },
    { value: 13, label: "13Min" },
    { value: 14, label: "14Min" },
    { value: 15, label: "15Min" },
    { value: 16, label: "16Min" },
    { value: 17, label: "17Min" },
    { value: 18, label: "18Min" },
    { value: 19, label: "19Min" },
    { value: 20, label: "20Min" },
    { value: 21, label: "21Min" },
    { value: 22, label: "22Min" },
    { value: 23, label: "23Min" },
    { value: 24, label: "24Min" },
    { value: 25, label: "25Min" },
    { value: 26, label: "26Min" },
    { value: 27, label: "27Min" },
    { value: 28, label: "28Min" },
    { value: 29, label: "29Min" },
    { value: 30, label: "30Min" },
    { value: 31, label: "31Min" },
    { value: 32, label: "32Min" },
    { value: 33, label: "33Min" },
    { value: 34, label: "34Min" },
    { value: 35, label: "35Min" },
    { value: 36, label: "36Min" },
    { value: 37, label: "37Min" },
    { value: 38, label: "38Min" },
    { value: 39, label: "39Min" },
    { value: 40, label: "40Min" },
    { value: 41, label: "41Min" },
    { value: 42, label: "42Min" },
    { value: 43, label: "43Min" },
    { value: 44, label: "44Min" },
    { value: 45, label: "45Min" },
    { value: 46, label: "46Min" },
    { value: 47, label: "47Min" },
    { value: 48, label: "48Min" },
    { value: 49, label: "49Min" },
    { value: 50, label: "50Min" },
    { value: 51, label: "51Min" },
    { value: 52, label: "52Min" },
    { value: 53, label: "53Min" },
    { value: 54, label: "54Min" },
    { value: 55, label: "55Min" },
    { value: 56, label: "56Min" },
    { value: 57, label: "57Min" },
    { value: 58, label: "58Min" },
    { value: 59, label: "59Min" },
  ];
  const seconds = [
    { value: "00", label: "00 Sec" },
    { value: "01", label: "01 Sec" },
    { value: "02", label: "02 Sec" },
    { value: "03", label: "03 Sec" },
    { value: "04", label: "04 Sec" },
    { value: "05", label: "05 Sec" },
    { value: "06", label: "06 Sec" },
    { value: "07", label: "07 Sec" },
    { value: "08", label: "08 Sec" },
    { value: "09", label: "09 Sec" },
    { value: "10", label: "10 Sec" },
    { value: "11", label: "11 Sec" },
    { value: "12", label: "12 Sec" },
    { value: "13", label: "13 Sec" },
    { value: "14", label: "14 Sec" },
    { value: "15", label: "15 Sec" },
    { value: "16", label: "16 Sec" },
    { value: "17", label: "17 Sec" },
    { value: "18", label: "18 Sec" },
    { value: "19", label: "19 Sec" },
    { value: "20", label: "20 Sec" },
    { value: "21", label: "21 Sec" },
    { value: "22", label: "22 Sec" },
    { value: "23", label: "23 Sec" },
    { value: "24", label: "24 Sec" },
    { value: "25", label: "25 Sec" },
    { value: "26", label: "26 Sec" },
    { value: "27", label: "27 Sec" },
    { value: "28", label: "28 Sec" },
    { value: "29", label: "29 Sec" },
    { value: "30", label: "30 Sec" },
    { value: "31", label: "31 Sec" },
    { value: "32", label: "32 Sec" },
    { value: "33", label: "33 Sec" },
    { value: "34", label: "34 Sec" },
    { value: "35", label: "35 Sec" },
    { value: "36", label: "36 Sec" },
    { value: "37", label: "37 Sec" },
    { value: "38", label: "38 Sec" },
    { value: "39", label: "39 Sec" },
    { value: "40", label: "40 Sec" },
    { value: "41", label: "41 Sec" },
    { value: "42", label: "42 Sec" },
    { value: "43", label: "43 Sec" },
    { value: "44", label: "44 Sec" },
    { value: "45", label: "45 Sec" },
    { value: "46", label: "46 Sec" },
    { value: "47", label: "47 Sec" },
    { value: "48", label: "48 Sec" },
    { value: "49", label: "49 Sec" },
    { value: "50", label: "50 Sec" },
    { value: "51", label: "51 Sec" },
    { value: "52", label: "52 Sec" },
    { value: "53", label: "53 Sec" },
    { value: "54", label: "54 Sec" },
    { value: "55", label: "55 Sec" },
    { value: "56", label: "56 Sec" },
    { value: "57", label: "57 Sec" },
    { value: "58", label: "58 Sec" },
    { value: "59", label: "59 Sec" },
  ];
  const hours = [
    { value: "00", label: "00 Hour" },
    { value: "01", label: "01 Hour" },
    { value: "02", label: "02 Hour" },
    { value: "03", label: "03 Hour" },
    { value: "04", label: "04 Hour" },
    { value: "05", label: "05 Hour" },
    { value: "06", label: "06 Hour" },
    { value: "07", label: "07 Hour" },
    { value: "08", label: "08 Hour" },
    { value: "09", label: "09 Hour" },
    { value: "10", label: "10 Hour" },
    { value: "11", label: "11 Hour" },
    { value: "12", label: "12 Hour" },
    { value: "13", label: "13 Hour" },
    { value: "14", label: "14 Hour" },
    { value: "15", label: "15 Hour" },
    { value: "16", label: "16 Hour" },
    { value: "17", label: "17 Hour" },
    { value: "18", label: "18 Hour" },
    { value: "19", label: "19 Hour" },
    { value: "20", label: "20 Hour" },
    { value: "21", label: "21 Hour" },
    { value: "22", label: "22 Hour" },
    { value: "23", label: "23 Hour" },
    { value: "24", label: "24 Hour" },
    { value: "25", label: "25 Hour" },
    { value: "26", label: "26 Hour" },
    { value: "27", label: "27 Hour" },
    { value: "28", label: "28 Hour" },
    { value: "29", label: "29 Hour" },
    { value: "30", label: "30 Hour" },
    { value: "31", label: "31 Hour" },
    { value: "32", label: "32 Hour" },
    { value: "33", label: "33 Hour" },
    { value: "34", label: "34 Hour" },
    { value: "35", label: "35 Hour" },
    { value: "36", label: "36 Hour" },
    { value: "37", label: "37 Hour" },
    { value: "38", label: "38 Hour" },
    { value: "39", label: "39 Hour" },
    { value: "40", label: "40 Hour" },
    { value: "41", label: "41 Hour" },
    { value: "42", label: "42 Hour" },
    { value: "43", label: "43 Hour" },
    { value: "44", label: "44 Hour" },
    { value: "45", label: "45 Hour" },
    { value: "46", label: "46 Hour" },
    { value: "47", label: "47 Hour" },
    { value: "48", label: "48 Hour" },
    { value: "49", label: "49 Hour" },
    { value: "50", label: "50 Hour" },
    { value: "51", label: "51 Hour" },
    { value: "52", label: "52 Hour" },
    { value: "53", label: "53 Hour" },
    { value: "54", label: "54 Hour" },
    { value: "55", label: "55 Hour" },
    { value: "56", label: "56 Hour" },
    { value: "57", label: "57 Hour" },
    { value: "58", label: "58 Hour" },
    { value: "59", label: "59 Hour" },
  ];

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

      <div className="grid grid-cols-15 gap-x-2 gap-y-4">
        <div className="flex flex-col col-span-15 lg:col-span-10 relative ">
          <div className="bg-[#FFFFFF] rounded shadow-xl p-6 -mt-10 mx-8  flex-col flex-1 ">
            <div
              className="text-[#000000] font-muli"
              style={{ fontSize: "18px", fontWeight: "400" }}
            >
              Image As<span className="text-[#FA626B] ml-1.5">*</span>
            </div>

            <div className="flex gap-4 flex-wrap mt-2">
              {["Image", "Color Picker"].map((imageAs) => (
                <label
                  key={imageAs}
                  className="flex items-center space-x-1 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                >
                  <input
                    type="radio"
                    value={imageAs}
                    checked={selectedImageAs === imageAs}
                    onChange={handleSelectedImageAsChange}
                    className="accent-[#007bff] w-3.5 h-3.5"
                  />
                  <span>{imageAs}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-center items-center">
              <div
                className="w-full max-w-sm   border-2 border-dashed bg-[#f4f5fa] border-[#6967ce]  mt-4 flex flex-col items-center justify-center text-center"
                style={{ minHeight: "500px" }}
              >
                <FiUploadCloud size={65} color="#6967ce" />
              </div>
            </div>
            <div
              className="text-[#6B6F80] font-muli flex items-center justify-center mt-5"
              style={{ fontSize: "12px", fontWeight: 400 }}
            >
              {" "}
              Please upload at least 768 X 1024 dimensions image.
            </div>
          </div>
          <div className="bg-[#FFFFFF] rounded shadow-xl p-6 mt-6 mx-8  flex-col flex-1 ">
            {" "}
            <div
              className="text-[#464855] font-comfortaa"
              style={{ fontWeight: 700, fontSize: "32px" }}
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
                id="username"
                type="text"
                placeholder="Workout Name"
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
                Overview{" "}
              </div>
              <textarea
                id="Overview"
                placeholder="Overview"
                className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
resize-none overflow-y-auto h-25"
                rows={3} // Start with 3 lines of height
              />
              {/* {errors.username && (
<p className="text-[#fa626b] text-sm mt-1">
{errors.username.message}
</p>
)} */}
            </div>
            <div className="mt-4 " />
            <div
              className="text-[#2b335e] font-muli"
              style={{ fontSize: "18.8px", fontWeight: "400" }}
            >
              Category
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
            <div className="mt-4 " />
            <div
              className="text-[#2b335e] font-muli"
              style={{ fontSize: "18.8px", fontWeight: "400" }}
            >
              Equipment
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
            <div className="mt-4 " />
            <div
              className="text-[#2b335e] font-muli"
              style={{ fontSize: "18.8px", fontWeight: "400" }}
            >
              Workout Group<span className="text-[#FA626B] ml-1.5">*</span>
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
            <div className="mt-4 " />
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Level<span className="text-[#FA626B] ml-1.5">*</span>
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
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                style={{ fontSize: "18.8px", fontWeight: "400" }}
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
                Created By <span className="text-[#FA626B] ml-1.5">*</span>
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
                  isMulti={false}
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
                Notes
              </div>
              <textarea
                id="Notes"
                placeholder="Notes"
                className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
resize-none overflow-y-auto h-25"
                rows={3} // Start with 3 lines of height
              />
              {/* {errors.username && (
               <p className="text-[#fa626b] text-sm mt-1">
             {errors.username.message}
            </p>
           )} */}
            </div>
          </div>
          <div className="bg-[#FFFFFF] rounded  p-6 mt-6   flex-col flex-1 ">
            <div
              className="text-[#2B335E] font-comfortaa mx-8"
              style={{ fontWeight: 900, fontSize: "18px" }}
            >
              Default setting for follow along workout
            </div>

            <div className=" h-px bg-gray-300 my-4 mx-8" />

            <div className="flex justify-between items-center my-3 mx-8">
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
                  hideSelectedOptions={false}
                />
                <div className="ml-3" />
                <CustomSelectTime
                  label=""
                  placeholder=""
                  options={seconds}
                  hideSelectedOptions={false}
                />
              </div>
            </div>
            <div className="flex justify-between items-center my-3 mx-8">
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
                  hideSelectedOptions={false}
                />
              </div>
            </div>
            <div className="flex justify-between items-center my-3  mx-8">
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
                  hideSelectedOptions={false}
                />
                <div className="ml-3" />
                <CustomSelectTime
                  label=""
                  placeholder=""
                  options={seconds}
                  hideSelectedOptions={false}
                />
              </div>
            </div>
            <div className="w-full h-px bg-gray-300 my-4" />
            <div
              className="text-[#2B335E] font-comfortaa  mx-8 "
              style={{ fontWeight: 900, fontSize: "18px" }}
            >
              Default setting for sets and reps workout
            </div>
            <div className=" h-px bg-gray-300 my-4 mx-8" />
            <div className="flex justify-between items-center my-3 mx-8">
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
                  hideSelectedOptions={false}
                />
                <div className="ml-3" />
                <CustomSelectTime
                  label=""
                  placeholder=""
                  options={minutes}
                  hideSelectedOptions={false}
                />
              </div>
            </div>
            <div className="flex justify-between items-center my-3 mx-8">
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
                hideSelectedOptions={false}
              />
            </div>
            <div className="flex justify-between items-center my-3 mx-8">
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
                  hideSelectedOptions={false}
                />
                <div className="ml-3" />
                <CustomSelectTime
                  label=""
                  placeholder=""
                  options={numbers}
                  hideSelectedOptions={false}
                />
              </div>
            </div>
            <div className="w-full h-px bg-gray-300 my-4" />
            <div
              className="text-[#000000] font-muli mx-8"
              style={{ fontSize: "18px", fontWeight: "400" }}
            >
              Workout type<span className="text-[#FA626B] ml-1.5">*</span>
            </div>

            <div className="flex gap-4 flex-wrap mt-2 mx-8">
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

        <div
          className="col-span-12 lg:col-span-5 "
          // style={{ position: "fixed", right: 20 }}
        >
          <div className="lg:w-[256px] lg:fixed ">
            <div
              className="  border-l p-6 mr-8 bg-[#FFFFFF] shadow-lg -mt-10 rounded "
              style={{ minHeight: "40px" }}
            >
              {" "}
              <div className="flex md:justify-between sm:justify-between">
                <div
                  className="text-[#464855] font-comfortaa"
                  style={{ fontWeight: 700, fontSize: "16px" }}
                >
                  Add Exercises
                </div>

                <Button
                  type="submit"
                  className={` !px-3 !py-2  gap-2 ml-3
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F]  rounded`}
                >
                  <HiOutlinePlusSm />
                </Button>
              </div>
            </div>
            <div
              className="  border-l p-6 mr-8 bg-[#FFFFFF] shadow-lg mt-6 rounded flex flex-col items-center  "
              style={{ minHeight: "150px" }}
            >
              <Button
                type="submit"
                className={` !px-5 !py-5  gap-2
                              text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                            focus:shadow-none hover:bg-[#5ED84F] font-muli rounded`}
              >
                Save
                <LiaCheckSolid />
              </Button>

              <Button
                type="submit"
                className={` !px-5 !py-5 ml-1 gap-2 mt-2.5
                              text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                             focus:shadow-none hover:bg-[#FA626B] font-muli rounded`}
              >
                Cancel
                <RxCross2 />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
