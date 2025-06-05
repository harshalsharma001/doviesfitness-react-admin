import React, { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { GoSearch } from "react-icons/go";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import CustomSelect from "../common/CustomSelect";
import ExerciseLibraryImg from "../../../assets/ExerciseLibrary.png";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import { FiPlay } from "react-icons/fi";
import { ROUTES } from "@/utils/constants";
import { useNavigate } from "react-router-dom";
import ModalEditExercise from "./ModalEditExercise";
import { showAlertDelete } from "./AlertDelete";
import ModalEditExerciseRight from "./ModalEditExerciseRight";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { AiOutlineDelete } from "react-icons/ai";
import ModalCommonVideo from "./ModalCommonVideo";

export default function ExerciseLibrary({ editExerciseKey }) {
  const navigate = useNavigate();

  const [level, setLevel] = useState("");
  const [equipment, setEquipment] = useState("");
  const [targetBody, setTargetBody] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");

  const [selectedIndexes, setSelectedIndexes] = useState([]);
  // const [selectedExerciseIds, setSelectedExerciseIds] = useState([]);

  const [editModalData, setEditModalData] = useState({
    show: false,
    key: null,
  });
  const [showVideoModal, setShowVideoModal] = useState(false);
  const handleAddFeed = () => {
    showAlertDelete({
      title: "Are you sure?",
      text: "You want to delete exercise?",
      icon: "warning",
    });
    return;
  };

  const [showEditScreen, setShowEditScreen] = useState(false);
  const [categoryData, setCategoryData] = useState([
    {
      exerciseId: 1,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Abs",
    },
    {
      exerciseId: 2,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Back",
    },
    {
      exerciseId: 3,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Forearm",
    },
    {
      exerciseId: 4,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Chest",
    },
    {
      exerciseId: 5,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Triceps",
    },
    {
      exerciseId: 6,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Biceps",
    },
    {
      exerciseId: 7,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Obliques",
    },
    {
      exerciseId: 8,
      exerciseImg: ExerciseLibraryImg,
      exercisename: "Quadriceps",
    },
  ]);
  const onChangeLevel = (selectedOption) => {
    setLevel(selectedOption);
  };
  const onChangeEquipment = (selectedOption) => {
    setEquipment(selectedOption.value);
  };
  const onChangeTargetBody = (selectedOption) => {
    setTargetBody(selectedOption.value);
  };
  const onChangeCategory = (selectedOption) => {
    setCategory(selectedOption.value);
  };
  const onChangeTags = (selectedOption) => {
    setTags(selectedOption.value);
  };
  const handleCancel = () => {
    setSelectedIndexes([]);
  };
  const handleDelete = () => {
    const updatedExercises = categoryData.filter(
      (exercise) => !selectedIndexes.includes(exercise.exerciseId)
    );

    setCategoryData(updatedExercises);
    setSelectedIndexes([]);
    console.log("categoryData", categoryData);
  };

  const levels = [
    { value: "selectLevel", label: "Select Level" },
    { value: "basic", label: "Basic" },
    { value: "moderate", label: "Moderate" },
    { value: "advance", label: "Advance" },
    { value: "allLevels", label: "All Levels" },
  ];
  const equipments = [
    { value: "abdominalBench", label: "Abdominal Bench" },
    { value: "barbells", label: "Barbells" },
    { value: "moderate", label: "Moderate" },
    { value: "advance", label: "Advance" },
    { value: "allLevels", label: "All Levels" },
  ];
  return (
    <div className="mx-auto ">
      {showEditScreen ? (
        <div
          style={{
            width: "-webkit-fill-available",
            height: "100vh",
            position: "fixed",
            top: 0,
            backgroundColor: "#fff",
            zIndex: 99999,
            transform: showEditScreen ? "translateX(0)" : "translateX(100vw)",
            transition: showEditScreen
              ? "transform 0.5s ease-in-out"
              : "transform 0.5s ease-in-out",
            padding: "2rem",
          }}
        >
          <ModalEditExerciseRight
            onBack={() => setShowEditScreen(false)}
            setShowModal={setShowEditScreen}
          />
        </div>
      ) : (
        <div>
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
              Exercise Library
            </div>

            <div className="flex">
              {selectedIndexes.length > 0 && (
                <div className="flex gap-4 mt-4 mr-4">
                  <Button
                    className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                focus:shadow-none hover:bg-[#FA626B] font-comfortaa  rounded`}
                    onClick={handleDelete}
                  >
                    Delete
                    <AiOutlineDelete />
                  </Button>

                  <Button
                    className={` !px-6 !py-6 ml-1 gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FDB901]
                 focus:shadow-none hover:bg-[#FDB901] font-comfortaa  rounded`}
                    onClick={handleCancel}
                  >
                    Cancel
                    <RxCross2 />
                  </Button>
                </div>
              )}
              <button>
                <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] sm:mt-3 text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
                  <div>
                    <FaPlus />
                  </div>
                  <div onClick={() => navigate(ROUTES.EXERCISE_ADD)}>
                    Create New Exercise
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div
            className="bg-[#fff] rounded  mt:0 lg:mx-8 md:mx-8  mx-4 flex-col
         md:justify-between lg:justify-between sm:flex-row grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 
         lg:grid-cols-4 gap-7 md:p-4 lg:p-5 p-4   lg:-mt-5 md:-mt-5 z-30"
            style={{
              boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Search
              </div>

              {/* Relative wrapper for input + icon */}
              <div className="relative w-full  mt-1">
                <input
                  type="text"
                  placeholder=""
                  className="w-full py-2 text-base border-[#cacfe7] pl-5 pr-10 rounded 
        !shadow-none text-[#3B4781] placeholder:text-[#cacfe7] 
        [placeholder-font-weight:800] border-[1px] 
        focus:border-[#6967CE] focus-visible:outline-none"
                />

                {/* Search Icon Positioned Absolutely */}
                <GoSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6B6F80]" />
              </div>
            </div>

            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Level
              </div>

              <CustomSelect
                label=""
                placeholder="Select Level"
                options={levels}
                value={level}
                onChange={onChangeLevel}
              />
            </div>

            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Equipment
              </div>

              <CustomSelect
                placeholder="Select Equipment"
                label=""
                isMulti
                options={equipments}
                value={equipment}
                onChange={onChangeEquipment}
              />
            </div>

            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Target body
              </div>

              <CustomSelect
                placeholder="Select Target body"
                label=""
                isMulti
                options={equipments}
                value={targetBody}
                onChange={onChangeTargetBody}
              />
            </div>

            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Category{" "}
              </div>

              <CustomSelect
                placeholder="Select Category"
                label=""
                isMulti
                options={equipments}
                value={category}
                onChange={onChangeCategory}
              />
            </div>

            <div>
              <div
                className="text-[#2B335E] font-muli"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                Tags{" "}
              </div>

              <CustomSelect
                placeholder="Select Tags"
                label=""
                isMulti
                options={equipments}
                value={tags}
                onChange={onChangeTags}
              />
            </div>

            <div className="flex gap-1 mt-6">
              <button>
                <div className="w-[120px] hover:brightness-110 transition-all duration-200 items-center bg-[#28AFD0]  text-white font-muli px-[22px] py-[10px] rounded text-[14px] cursor-pointer  font-semibold">
                  <div>Search</div>
                </div>
              </button>

              <button>
                <div className="w-[130px] hover:brightness-110 transition-all duration-200  items-center bg-[#464855]  text-white font-muli px-[22px] py-[10px] rounded text-[14px] cursor-pointer  font-semibold">
                  <div>Clear Search</div>
                </div>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:p-6 lg:p-6 p-2 ml-2  mt-4 ">
            {categoryData.map((category, index) => (
              <Card
                key={index}
                className=" rounded-t relative  border-0"
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className="mb-2 overflow-hidden rounded-t relative">
                  <img
                    src={category.exerciseImg}
                    alt={category.exercisename}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-start  justify-end bg-black/50 p-1 ">
                    <button
                      onClick={() => setShowEditScreen(true)}
                      className="p-2.5 rounded z-1 bg-[#6967CE] text-white hover:brightness-110 transition-all duration-200"
                    >
                      <BiEdit size={16} />
                    </button>
                  </div>
                  <div className="absolute inset-0  flex items-center justify-center">
                    <FiPlay
                      onClick={() => setShowVideoModal(true)}
                      size={40}
                      className="bg-[#F00000] rounded-full p-[10px]"
                      color="white"
                    />
                  </div>
                </div>
                <div className="p-2 flex flex-col gap-2">
                  <div className="justify-between items-center flex">
                    <span
                      className="font-muli  text-[#6B6F80]"
                      style={{ fontSize: "14px", fontWeight: 700 }}
                    >
                      Battle Rope Waves
                    </span>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "ExerciseName" })
                      }
                      size={16}
                      color="#6b6F80"
                    />
                  </div>

                  <div className=" items-center justify-between group flex  w-full max-w-full">
                    <div className="flex max-w-[85%]">
                      <span
                        className="font-muli  text-[#6B6F80]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        Level
                      </span>
                      <span
                        className="font-muli  text-[#6B6F80] ml-7  mx-2  overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ fontSize: "13px", fontWeight: 400 }}
                      >
                        Moderate
                      </span>
                    </div>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "Level" })
                      }
                      size={15}
                      className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>

                  <div className=" items-center justify-between group  flex  w-full max-w-full">
                    <div className=" flex max-w-[85%]">
                      <span
                        className="font-muli  text-[#6B6F80]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        Equipment
                      </span>
                      <span
                        className="font-muli  text-[#6B6F80]  ml-7 mx-2 overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ fontSize: "13px", fontWeight: 400 }}
                      >
                        Anchored Ropes
                      </span>
                    </div>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "Equipment" })
                      }
                      size={15}
                      className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>

                  <div className=" items-center justify-between group flex  w-full max-w-full">
                    <div className="flex max-w-[85%]">
                      <span
                        className="font-muli  text-[#6B6F80]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        Target Body{" "}
                      </span>
                      <span
                        className="font-muli  text-[#6B6F80] ml-7 mx-2 overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ fontSize: "13px", fontWeight: 400 }}
                      >
                        Chest
                      </span>
                    </div>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "TargetBody" })
                      }
                      size={15}
                      className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>

                  <div className=" items-center justify-between group flex  w-full max-w-full">
                    <div className=" flex max-w-[85%]">
                      <span
                        className="font-muli  text-[#6B6F80]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        Tags
                      </span>
                      <span
                        className="font-muli  text-[#6B6F80] mx-2 ml-7 overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ fontSize: "13px", fontWeight: 400 }}
                      >
                        Gym
                      </span>
                    </div>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "Tags" })
                      }
                      size={15}
                      className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>

                  <div className=" items-center justify-between group flex  w-full max-w-full">
                    <div className=" flex max-w-[85%]">
                      <span
                        className="font-muli  text-[#6B6F80]"
                        style={{ fontSize: "13px", fontWeight: 700 }}
                      >
                        Category
                      </span>
                      <span
                        className="font-muli  text-[#6B6F80] ml-7 mx-2 overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ fontSize: "13px", fontWeight: 400 }}
                      >
                        Cardio
                      </span>
                    </div>
                    <BiEdit
                      onClick={() =>
                        setEditModalData({ show: true, key: "Category" })
                      }
                      size={15}
                      className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex justify-between">
                    <div
                      onClick={() => {
                        if (selectedIndexes.includes(category.exerciseId)) {
                          setSelectedIndexes((prev) =>
                            prev.filter((i) => i !== category.exerciseId)
                          );
                        } else {
                          setSelectedIndexes((prev) => [
                            ...prev,
                            category.exerciseId,
                          ]);
                        }
                      }}
                      className="ml-3 flex items-center gap-2"
                    >
                      <div
                        className={`w-7 h-7 border-2 rounded-full border-[#5ed84f] flex items-center justify-center cursor-pointer group
         ${
           selectedIndexes.includes(category.exerciseId)
             ? "bg-[#5ed84f]"
             : "bg-white"
         }`}
                      >
                        <BsCheckLg
                          className={`text-base transition-opacity duration-200 
           ${
             selectedIndexes.includes(category.exerciseId)
               ? "text-white opacity-100"
               : "text-[#5ed84f] opacity-0 group-hover:opacity-100"
           }`}
                        />
                      </div>
                    </div>

                    <div className=" right-4 flex gap-1">
                      <button
                        onClick={handleAddFeed}
                        className="p-2.5 rounded bg-[#FA626B] text-white hover:brightness-110 transition-all duration-200"
                      >
                        <RiDeleteBinLine size={16} />
                      </button>
                      <button
                        onClick={() =>
                          navigate(`/exercise/editexerciselibrary/${index}`)
                        }
                        className="p-2.5 rounded bg-[#6967CE] text-white hover:brightness-110 transition-all duration-200"
                      >
                        <BiEdit size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <ModalEditExercise
            showModal={editModalData.show}
            setShowModal={(show) =>
              setEditModalData({ ...editModalData, show })
            }
            editKey={editModalData.key}
          />
          {showVideoModal && (
            <ModalCommonVideo
              showModal={showVideoModal}
              setShowModal={setShowVideoModal}
            />
          )}
        </div>
      )}
    </div>
  );
}
