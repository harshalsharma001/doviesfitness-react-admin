import React from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import thumbnail from "../../../assets/thumbnail.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";

export default function ModalEditExerciseRight({ setShowModal, showModal }) {
  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white p-3 rounded"
      >
        Open Modal
      </button>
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
          width: "-webkit-fill-available",
          height: "100vh",
          position: "fixed",
          top: 0,
          // right: 0,
          backgroundColor: "#f4f5fa",
          zIndex: 99999,
          // transform: showModal ? "translateX(0)" : "translateX(100vw)",
          transition: showModal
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
            onClick={() => setShowModal(false)}
            className="text-[#FA626B] font-comfortaa text-4xl "
            style={{ fontWeight: 700 }}
          >
            <IoCloseSharp size={20} />
          </button>
        </div>

        <div
          className="bg-[#fff] w-full rounded mt-5  p-6  mx-6 "
          style={{
            minHeight: "450px",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="flex flex-col md:justify-between lg:justify-between sm:flex-row ">
            {/* Upload Box */}
            <div
              className="flex-1 border-2 border-dashed 
            border-[#6967ce]  bg-gray-50 p-20  flex flex-col items-center justify-center text-center sm:mr-6 max-w-[900px] mx-auto"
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
                style={{
                  fontWeight: "700",
                  fontSize: "20.8px",
                  marginTop: "20px",
                }}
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
              placeholder="Exercise Name"
              className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
            />
          </div>
          <div className="mt-8">
            <Button
              type="submit"
              onClick={() => setShowModal(false)}
              className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded`}
            >
              Update
              <LiaCheckSolid />
            </Button>

            <Button
              type="submit"
              onClick={() => setShowModal(false)}
              className={` !px-6 !py-6 ml-1 gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                 focus:shadow-none hover:bg-[#FA626B] font-muli   rounded`}
            >
              Cancel
              <RxCross2 />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
