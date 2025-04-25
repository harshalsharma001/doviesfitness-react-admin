import React from "react";
import thumbnail from "../../../assets/thumbnail.png";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { FiUploadCloud } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import Select, { components } from "react-select";
import makeAnimated from "react-select/animated";
export default function AddExercise() {
  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];
  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <MdOutlineArrowDropDown className="text-[#464855]" size={25} />
      </components.DropdownIndicator>
    );
  };
  const customStyles = {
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
    <div className="mx-auto bg-[#f4f5fa]">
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
        className="bg-[#f4f5fa] rounded shadow-md p-6 -mt-10 mx-6 flex flex-col md:justify-between lg:justify-between sm:flex-row"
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
      <div className="bg-[#f4f5fa] rounded shadow-md p-6 my-5  mx-6 ">
        <div
          className="text-[#2b335e] font-muli"
          style={{ fontSize: "18.8px", fontWeight: "400" }}
        >
          Exercise Name
        </div>
        <Input
          // {...register("username")}
          // onClick={() => setShadowVisible(true)}
          id="username"
          type="text"
          placeholder="Exercise Name"
          className=" py-5 text-base border-[#cacfe7] mt-2 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
        />
        {/* {errors.username && (
          <p className="text-[#fa626b] text-sm mt-1">
            {errors.username.message}
          </p>
        )} */}
        <div className="mt-4" />
        <div
          className="text-[#2b335e] font-muli"
          style={{ fontSize: "18.8px", fontWeight: "400" }}
        >
          Category
        </div>
        <div className="p-8">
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
          />
        </div>
        <div className="mt-4" />
        <div
          className="text-[#2b335e] font-muli "
          style={{ fontSize: "18.8px", fontWeight: "400" }}
        >
          Description{" "}
        </div>
        <Input
          // {...register("username")}
          // onClick={() => setShadowVisible(true)}
          id="username"
          type="text"
          className="pl-10 py-5 text-base border-[#cacfe7] mt-2 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
        />
        {/* {errors.username && (
          <p className="text-[#fa626b] text-sm mt-1">
            {errors.username.message}
          </p>
        )} */}
      </div>
    </div>
  );
}
