import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { GoSearch } from "react-icons/go";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import CustomSelect from "../common/CustomSelect";
import ExerciseLibraryImg from "../../../assets/ExerciseLibrary.png";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import { FiPlay } from "react-icons/fi";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { useNavigate } from "react-router-dom";
import ModalEditExercise from "./ModalEditExercise";
import { showAlertDelete } from "./AlertDelete";
import ModalEditExerciseRight from "./ModalEditExerciseRight";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { AiOutlineDelete } from "react-icons/ai";
import ModalCommonVideo from "./ModalCommonVideo";
import {
  getExerciseList,
  getTagMasters,
  handleFetchBodyPartData,
  handleFetchEquipmentData,
  handleGetExerciseCategory,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import InfiniteScroll from "react-infinite-scroll-component";
import useDebounce from "../common/debounce/useDebounce";
import { Input } from "@/components/ui/input";
import { showAlert } from "@/utils/sweetAlert";
import toastr from "toastr";

export default function ExerciseLibrary({ editExerciseKey }) {
  const navigate = useNavigate();

  const [level, setLevel] = useState("");
  const [equipment, setEquipment] = useState([]);
  const [targetBody, setTargetBody] = useState([]);
  const [category, setCategory] = useState([]);
  const [tags, setTags] = useState([]);

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [equipmentOptions, setEquipmentOptions] = useState([]);
  const [bodyPartOptions, setBodyPartOptions] = useState([]);
  const [tagOptions, setTagOptions] = useState([]);

  const [searchKey, setSearchKey] = useState("");
  const [exerciseData, setExerciseData] = useState([]);
  console.log(exerciseData, "exerciseData");
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(8);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const debouncedInput = useDebounce(searchKey, 500);

  const [selectedIndexes, setSelectedIndexes] = useState([]);
  // const [selectedExerciseIds, setSelectedExerciseIds] = useState([]);

  const [editModalData, setEditModalData] = useState({
    show: false,
    key: null,
  });
  const [showVideoModal, setShowVideoModal] = useState({
    show: false,
    url: "",
  });

  const handleConfirmDelete = async (id) => {
    const postData = new FormData();

    // if (id == "mainDelete") {
    //   const selectedIds = selectedItems.join(",");
    //   postData.append("id", selectedIds);
    // } else {
    //   postData.append("id", id);
    // }

    // try {
    //   const response = await deleteExerciseCategory(postData);
    //   if (response?.settings?.success == SETTINGS.ONE) {
    //     await getExerciseCategoryData({ reset: true });
    //     setOffset(0);
    //     setSelectedItems([]);
    //     toastr.success(response?.settings?.message);
    //   } else {
    //     toastr.error(response?.settings?.message);
    //   }
    // } catch (error) {}
  };

  const handleDeleteLibrary = () => {
    showAlertDelete({
      title: "Are you sure?",
      text: "You want to delete exercise?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(id),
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

  useEffect(() => {
    // totalRecords && toastr.success(`Total records found: ${totalRecords}`);
  }, [totalRecords]);

  useEffect(() => {
    handleGetExerciseList();
  }, [offset, debouncedInput, level, equipment, targetBody, category, tags]);

  const handleGetExerciseList = async () => {
    let params = {
      limit,
      offset,
      exercise: debouncedInput,
      level: level?.label,
      equipment: equipment.map((item) => item.value).join(","),
      bodyPart: targetBody.map((item) => item.value).join(","),
      category: category.map((item) => item.value).join(","),
      tag: tags.map((item) => item.value).join(","),
    };

    try {
      const response = await getExerciseList(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data;

        if (offset == 0) {
          setExerciseData(responseData);
        } else {
          setExerciseData((prev) => [...prev, ...responseData]);
        }

        setTotalRecords(response?.total_records);
        // toastr.success(`Total records found: ${response?.total_records}`);
      }
    } catch (error) {}
  };

  const handleNextScroll = () => {
    setOffset((prev) => prev + 1);
  };

  const onChangeLevel = (selectedOption) => {
    setLevel(selectedOption);
  };
  const onChangeEquipment = (selectedOption) => {
    setEquipment(selectedOption);
  };
  const onChangeTargetBody = (selectedOption) => {
    setTargetBody(selectedOption);
  };
  const onChangeCategory = (selectedOption) => {
    setCategory(selectedOption);
  };
  const onChangeTags = (selectedOption) => {
    setTags(selectedOption);
  };

  const handleCancel = () => {
    setSelectedItems([]);
  };
  // const handleDelete = () => {
  //   const updatedExercises = categoryData.filter(
  //     (exercise) => !selectedIndexes.includes(exercise.exerciseId)
  //   );

  //   setCategoryData(updatedExercises);
  //   setSelectedIndexes([]);
  //   console.log("categoryData", categoryData);
  // };

  const levelOptions = [
    { value: "selectLevel", label: "Select Level" },
    { value: "basic", label: "Basic" },
    { value: "moderate", label: "Moderate" },
    { value: "advance", label: "Advance" },
    { value: "allLevels", label: "All Levels" },
  ];

  //get options data list api call
  useEffect(() => {
    getCategoryData();
    getEquipmentData();
    getBodyPartData();
    TagMasters();
  }, []);

  const getCategoryData = async () => {
    let params = { limit: "", offset: "" };

    try {
      const response = await handleGetExerciseCategory(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.categoryList;

        const categoryList = responseData.map((item) => ({
          label: item.vDisplayName,
          value: item.iExerciseCategoryId,
        }));

        setCategoryOptions(categoryList);
      }
    } catch (error) {}
  };

  const getEquipmentData = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await handleFetchEquipmentData(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.listing;

        const equipment = responseData.map((item) => ({
          label: item.vEquipmentName,
          value: item.iEquipmentMasterId,
        }));

        setEquipmentOptions(equipment);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  const getBodyPartData = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await handleFetchBodyPartData(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.bodyParts;

        const bodyPart = responseData.map((item) => ({
          label: item.vBodyPartName,
          value: item.iBodypartMasterId,
        }));

        setBodyPartOptions(bodyPart);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  const TagMasters = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await getTagMasters(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.tagList;

        const Tags = responseData.map((item) => ({
          label: item.vTagName,
          value: item.iTagMasterId,
        }));

        setTagOptions(Tags);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.log("Error", response?.settings?.message);
    }
  };

  const handleClearSearch = () => {
    setSearchKey("");
    setLevel("");
    setEquipment([]);
    setTargetBody([]);
    setCategory([]);
    setTags([]);
  };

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
              className="text-white font-comfortaa text-[20px] sm:text-[24px]"
              style={{ fontWeight: "700" }}
            >
              Exercise Library
            </div>

            <div className="flex">
              {selectedItems.length > 0 && (
                <div className="flex gap-4 mt-4 mr-4">
                  <Button
                    className={` !px-5 !py-5  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                focus:shadow-none hover:bg-[#FA626B] font-comfortaa  rounded`}
                    onClick={() => handleDeleteLibrary("mainDelete")}
                  >
                    Delete
                    <AiOutlineDelete />
                  </Button>

                  <Button
                    className={` !px-5 !py-5 ml-1 gap-2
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
                <div className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] sm:mt-3 text-white font-muli px-[18px] py-[10px] rounded text-[14px] cursor-pointer gap-2 font-semibold">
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
         lg:grid-cols-4 gap-7 md:p-4 lg:p-5 p-4   lg:-mt-6 md:-mt-5 z-30"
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
              <div className="relative w-full  mt-2">
                <Input
                  type="text"
                  placeholder=""
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                  onInput={cleanInputSpaces}
                  className="w-full py-5 text-base border-[#cacfe7] pl-5 pr-10 rounded 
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
                options={levelOptions}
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
                options={equipmentOptions}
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
                options={bodyPartOptions}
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
                options={categoryOptions}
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
                options={tagOptions}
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

              <button onClick={() => handleClearSearch()}>
                <div className="w-[130px] hover:brightness-110 transition-all duration-200  items-center bg-[#464855]  text-white font-muli px-[22px] py-[10px] rounded text-[14px] cursor-pointer  font-semibold">
                  <div>Clear Search</div>
                </div>
              </button>
            </div>
          </div>
          <InfiniteScroll
            scrollableTarget="scrollableFeed" // 👈 Important
            dataLength={exerciseData.length}
            next={handleNextScroll}
            hasMore={exerciseData.length < totalRecords}
            loader={loading && <MiniLoader />}
            // endMessage={
            //   <p className="text-center py-4 text-gray-500">No more feeds.</p>
            // }
            scrollThreshold="95%" // 👈 Trigger API when 95% of scroll is reached
          >
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:p-6 lg:p-6 p-2 ml-2  mt-4 ">
              {exerciseData.map((category, index) => (
                <Card
                  key={index}
                  className=" rounded-t relative  border-0"
                  style={{
                    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <div
                    className="mb-2 overflow-hidden rounded-t relative cursor-pointer"
                    onClick={() =>
                      setShowVideoModal({
                        show: true,
                        url: category.vVideo,
                      })
                    }
                  >
                    <img
                      src={category.vImage}
                      alt={category.vExerciseName}
                      className="w-full h-full aspect-[1/1] object-cover"
                    />
                    <div className="absolute inset-0 flex items-start  justify-end bg-black/50 p-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // 👈 Prevent click from bubbling to parent
                          setShowEditScreen(true);
                        }}
                        className="p-2.5 rounded z-1 bg-[#6967CE] text-white hover:brightness-110 transition-all duration-200"
                      >
                        <BiEdit size={16} />
                      </button>
                    </div>
                    <div className="absolute inset-0  flex items-center justify-center">
                      <FiPlay
                        size={40}
                        className="bg-[#F00000] rounded-full p-[10px]"
                        color="white"
                      />
                    </div>
                  </div>
                  <div className="p-2 flex flex-col gap-2">
                    <div className="justify-between items-center flex gap-2">
                      <span
                        className="font-muli  text-[#6B6F80] overflow-ellipsis overflow-hidden whitespace-nowrap"
                        style={{ fontSize: "14px", fontWeight: 700 }}
                      >
                        {category.vExerciseName}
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
                          {category.eAccessLevel}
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
                          {category.vEquipment}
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
                          className="font-muli  text-[#6B6F80] whitespace-nowrap"
                          style={{ fontSize: "13px", fontWeight: 700 }}
                        >
                          Target Body
                        </span>
                        <span
                          className="font-muli  text-[#6B6F80] ml-7 mx-2 overflow-hidden text-ellipsis whitespace-nowrap "
                          style={{ fontSize: "13px", fontWeight: 400 }}
                        >
                          {category.vBodyPart}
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
                          {category.vTag}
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
                          {category.categoryName}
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
                          if (selectedItems.includes(category.iExercisesId)) {
                            setselectedItems((prev) =>
                              prev.filter((i) => i !== category.iExercisesId)
                            );
                          } else {
                            setselectedItems((prev) => [
                              ...prev,
                              category.iExercisesId,
                            ]);
                          }
                        }}
                        className="ml-3 flex items-center gap-2"
                      >
                        <div
                          className={`w-7 h-7 border-2 rounded-full border-[#5ed84f] flex items-center justify-center cursor-pointer group
         ${
           selectedItems.includes(category.iExercisesId)
             ? "bg-[#5ed84f]"
             : "bg-white"
         }`}
                        >
                          <BsCheckLg
                            className={`text-base transition-opacity duration-200 
           ${
             selectedItems.includes(category.iExercisesId)
               ? "text-white opacity-100"
               : "text-[#5ed84f] opacity-0 group-hover:opacity-100"
           }`}
                          />
                        </div>
                      </div>

                      <div className=" right-4 flex gap-1">
                        <button
                          // onClick={handleAddFeed}
                          onClick={() => handleDeleteLibrary(item.iExercisesId)}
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
          </InfiniteScroll>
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
