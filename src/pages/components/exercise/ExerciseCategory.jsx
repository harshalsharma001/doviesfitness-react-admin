import React from "react";
import { FaPlus, FaTrash } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import dummyExerciseImg from "../../../assets/dummyExerciseImg.jpeg";
import { Card } from "@/components/ui/card";

export default function ExerciseCategory() {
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
    <div className="mx-auto">
      {/* Header */}
      <div
        className="h-[120px] items-center p-8 flex justify-between"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-white font-comfortaa text-[20px] sm:text-[24px]"
          style={{ fontWeight: "700" }}
        >
          Exercise Category
        </div>
        <button>
          <div className="flex justify-between items-center bg-[#6967ce] text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
            <div>
              <FaPlus />
            </div>
            <div>Create New Exercise Category</div>
          </div>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
        {categoryData.map((category, index) => (
          <Card key={index} className="shadow-lg rounded relative group">
            <div className="aspect-square mb-4 overflow-hidden rounded">
              <img
                src={category.exerciseImg}
                alt={category.exercisename}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className=" text-[#464855]  font-comfortaa  mb-4"
              style={{ fontSize: "17px", fontWeight: 700 }}
            >
              {category.exercisename}
            </div>

            {/* Actions */}
            {/* <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border border-white" />
            </div> */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="p-3 rounded bg-[#FA626B] text-white hover:bg-[#FA626B]">
                <RiDeleteBinLine size={16} />
              </button>
              <button className="p-3 rounded bg-[#464855] text-white hover:bg-[#464855]">
                <BiEdit size={16} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
