import React, { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import dummyExerciseImg from "../../../assets/dummyExerciseImg.jpeg";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import ModalExerciseCategory from "./ModalExerciseCategory";

export default function ExerciseCategory() {
  const [showModal, setShowModal] = useState(false);
  const [selectedIndexes, setSelectedIndexes] = useState([]);
  const categoryData = [
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Abs",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Back",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Forearm",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Chest",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Triceps",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Biceps",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Obliques",
    },
    {
      exerciseImg: dummyExerciseImg,
      exercisename: "Quadriceps",
    },
  ];
  return (
    <div className="mx-auto ">
      {/* Header */}
      <div
        className="h-[120px] items-center md:flex lg:flex lg:p-8 md:p-8 sm:p-4 p-4 justify-between"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-white font-comfortaa text-[20px] mb-3 md:mb-1 lg:mb-1 "
          style={{ fontWeight: "700" }}
        >
          Exercise Category
        </div>
        <button onClick={() => setShowModal(true)}>
          <div className="flex justify-between items-center bg-[#6967ce]  text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
            <div>
              <FaPlus />
            </div>
            <div>Create New Exercise Category</div>
          </div>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:p-6 lg:p-6 p-2 ml-2 z-30 lg:-mt-10 md:-mt-10">
        {categoryData.map((category, index) => (
          <Card key={index} className="shadow-lg rounded-t relative   border-0">
            <div className=" mb-2 overflow-hidden rounded-t">
              <img
                src={category.exerciseImg}
                alt={category.exercisename}
                className="w-full h-full object-cover "
              />
            </div>

            <div className="p-3">
              <div
                className=" text-[#464855]  font-comfortaa  mb-4"
                style={{ fontSize: "17px", fontWeight: 700 }}
              >
                {category.exercisename}
              </div>

              <div className="flex justify-between">
                <div
                  onClick={() => {
                    if (selectedIndexes.includes(index)) {
                      setSelectedIndexes(
                        selectedIndexes.filter((i) => i !== index)
                      );
                    } else {
                      setSelectedIndexes([...selectedIndexes, index]);
                    }
                  }}
                  className="ml-3 flex items-center gap-2"
                >
                  <div
                    className={`w-7 h-7 border-2 rounded-full border-[#5ed84f] flex items-center justify-center cursor-pointer group
      ${selectedIndexes.includes(index) ? "bg-[#5ed84f]" : "bg-white"}`}
                  >
                    <BsCheckLg
                      className={`text-base transition-opacity duration-200 
        ${
          selectedIndexes.includes(index)
            ? "text-white opacity-100"
            : "text-[#5ed84f] opacity-0 group-hover:opacity-100"
        }`}
                    />
                  </div>
                </div>
                <div className=" right-4 flex gap-1">
                  <button className="p-3 rounded bg-[#FA626B] text-white hover:brightness-120">
                    <RiDeleteBinLine size={16} />
                  </button>
                  <button className="p-3 rounded bg-[#464855] text-white hover:brightness-120">
                    <BiEdit size={16} />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <ModalExerciseCategory
        showModal={showModal}
        setShowModal={setShowModal}
      />
    </div>
  );
}
