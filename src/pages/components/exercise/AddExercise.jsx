import React from "react";
import thumbnail from "../../../assets/thumbnail.png";
import { FiUploadCloud } from "react-icons/fi";

export default function AddExercise() {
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
          className="text-white font-comfortaa"
          style={{ fontWeight: "700", fontSize: "24.16px" }}
        >
          Add Exercise Library
        </div>
      </div>

      {/* Main Content */}
      {/* <div
        className="bg-[#1437e6] p-6 md:p-16 mx-4 md:mx-7 flex flex-col  gap-8 md:gap-20 justify-between w-full"
        style={{ minHeight: "400px" }}
      > */}
      <div className="bg-[#1437e6] rounded-2xl shadow-md p-6 mx-6 flex flex-col md:flex-row">
        {/* Upload Box */}
        <div className="flex-1 border-2 border-dashed border-[#6967ce] rounded-md bg-gray-50 mx-10 mb-7 p-10 flex flex-col items-center justify-center text-center">
          <FiUploadCloud size={60} color="#6967ce" />
          <div
            className="text-[#464855] font-comfortaa mt-4"
            style={{ fontSize: "21.12px", fontWeight: "400" }}
          >
            Select a Media Files
          </div>
        </div>

        {/* Thumbnail Preview */}
        <div className="flex flex-col gap-4 items-start">
          <div
            className="text-[#464855] font-comfortaa"
            style={{ fontWeight: "700", fontSize: "20.8px" }}
          >
            Thumbnail Image
          </div>
          <div
            className="p-1 border border-[#626e82] rounded bg-[#f9fafd] h-40 w-40"
            style={{
              backgroundImage: `url(${thumbnail})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
      </div>
    </div>
  );
}
