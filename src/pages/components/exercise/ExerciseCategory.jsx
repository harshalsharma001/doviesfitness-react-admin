import React, { useEffect, useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import ModalExerciseCategory from "./ModalExerciseCategory";
import { SweetDelete } from "../common/modal/SweetDelete";
import { Button } from "@/components/ui/button";
import { AiOutlineDelete } from "react-icons/ai";
import { handleGetExerciseCategory } from "@/services/APIClient";
import Pagination from "../common/pagination/Pagination";
import { SETTINGS } from "@/utils/statusCodes";

export default function ExerciseCategory() {
  const [modalType, setModalType] = useState("");
  const [exerciseCategory, setExerciseCategory] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndexes, setSelectedIndexes] = useState([]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };
  useEffect(() => {
    getExerciseCategoryData();
  }, [offset]);

  //get exercise category
  const getExerciseCategoryData = async () => {
    let data = { limit, offset };
    try {
      const response = await handleGetExerciseCategory(data);
      console.log("API Response:", response);
      if (response?.settings?.success == SETTINGS.ONE) {
        const rawList = response?.data?.categoryList;
        console.log("Raw List:", rawList);
        setExerciseCategory(rawList);
        setTotalRecords(response?.data?.totalRecords);
      }
    } catch (error) {}
  };

  //single delete modal
  const handleDeleteEquipment = () => {
    SweetDelete({
      title: "Are u Sure?",
      text: "You want to delete this category?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(),
    });
  };

  return (
    <div className="mx-auto ">
      <div
        className="h-auto top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center mb-4">
          <div
            className="text-white font-comfortaa text-[20px] mb-3 md:mb-1 lg:mb-1 "
            style={{ fontWeight: "700" }}
          >
            Exercise Category
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            {selectedIndexes.length > 0 && (
              <div className="flex gap-4 mt-4 mr-4">
                <Button
                  onClick={() => handleDeleteEquipment()}
                  className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                focus:shadow-none hover:bg-[#FA626B] font-comfortaa  rounded hover:brightness-120`}
                >
                  Delete
                  <AiOutlineDelete />
                </Button>
              </div>
            )}
            <button
              onClick={() => {
                setModalType("add");
                setShowModal(true);
              }}
            >
              <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] sm:mt-3 text-white font-muli px-[22px] py-[8px] rounded text-[14px] cursor-pointer gap-2 font-semibold ">
                <div>
                  <FaPlus />
                </div>
                <div>Create New Exercise Category</div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:p-6 lg:p-6 p-2 ml-2 z-30 lg:-mt-10 md:-mt-10">
        {exerciseCategory.map((item, index) => (
          <Card
            key={item.ExerciseCategoryId}
            className=" rounded-t relative   border-0"
            style={{
              boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className=" mb-2 overflow-hidden rounded-t">
              <img
                src={item.vImage}
                alt={item.vDisplayName}
                className="w-full h-full object-cover "
              />
            </div>

            <div className="p-3">
              <div
                className=" text-[#464855]  font-comfortaa  mb-4"
                style={{ fontSize: "17px", fontWeight: 700 }}
              >
                {item.vDisplayName}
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
                    className={` transition transform active:scale-125 w-7 h-7 border-2 rounded-full border-[#5ed84f] flex items-center justify-center cursor-pointer group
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
                  <button
                    // onClick={() => handleDeleteEquipment()}
                    onClick={() => alert(item.vDisplayName)}
                    className="p-3 rounded bg-[#FA626B] text-white hover:brightness-120"
                  >
                    <RiDeleteBinLine size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setModalType("edit");
                      setShowModal(true);
                    }}
                    className="p-3 rounded bg-[#464855] text-white hover:brightness-120"
                  >
                    <BiEdit size={16} />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Pagination
        totalRecords={totalRecords}
        limit={limit}
        offset={offset}
        onPageChange={handlePageChange}
        getExerciseCategoryData={getExerciseCategoryData}
      />
      <ModalExerciseCategory
        showModal={showModal}
        setShowModal={setShowModal}
        modalType={modalType}
      />
    </div>
  );
}
