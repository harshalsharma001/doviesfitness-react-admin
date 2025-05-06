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

export default function AddWorkout() {
  const [selectedImageAs, setSelectedImageAs] = useState("Image");
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [displayNewsFeed, setDisplayNewsFeed] = useState("No");
  const [displayTag, setDisplayTag] = useState("No");
  const [allowNotification, setAllowNotification] = useState("Yes");
  const [status, setStatus] = useState("Active");
  const handleSelectedImageAsChange = (e) => {
    setSelectedImageAs(e.target.value);
  };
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
                className="w-full max-w-sm   border-2 border-dashed border-[#6967ce] bg-gray-50 mt-4 flex flex-col items-center justify-center text-center"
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
              className="text-[#464855] "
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
        </div>

        <div
          className="col-span-12 lg:col-span-5 "
          // style={{ position: "fixed", right: 20 }}
        >
          <div className="w-[256px] fixed">
            <div
              className="  border-l p-6 mr-8 bg-[#FFFFFF] shadow-lg -mt-10 rounded "
              style={{ minHeight: "40px" }}
            >
              {" "}
              <div className="flex ">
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
