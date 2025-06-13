import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { GoSearch } from "react-icons/go";
import { RiDeleteBinLine } from "react-icons/ri";
import { BiEdit } from "react-icons/bi";
import CustomSelect from "../common/CustomSelect";
import { Card } from "@/components/ui/card";
import { BsCheckLg } from "react-icons/bs";
import { FiPlay } from "react-icons/fi";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { useNavigate } from "react-router-dom";
import ModalEditExercise from "./ModalEditExercise";
import ModalEditExerciseRight from "./ModalEditExerciseRight";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { AiOutlineDelete } from "react-icons/ai";
import ModalCommonVideo from "./ModalCommonVideo";
import {
  deleteByAdmin,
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
import { SweetDelete } from "../common/modal/SweetDelete";
import MiniLoader from "../common/loader/MiniLoader";

export default function ExerciseLibrary() {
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
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(8);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const debouncedInput = useDebounce(searchKey, 500);

  useEffect(() => {
    if (searchKey) {
      setOffset(0);
    }
  }, [searchKey]);

  const [editModalData, setEditModalData] = useState({
    show: false,
    key: null,
    options: [],
  });

  const [showVideoModal, setShowVideoModal] = useState({
    show: false,
    url: "",
  });

  const isSearching =
    debouncedInput.length ||
    level?.value ||
    equipment.length ||
    targetBody.length ||
    category.length ||
    tags.length;

  const handleConfirmDelete = async (id) => {
    const postData = new FormData();
    postData.append("type", "exercise");

    if (id == "mainDelete") {
      const selectedIds = selectedItems.join(",");
      postData.append("id", selectedIds);
    } else {
      postData.append("id", id);
    }

    try {
      const response = await deleteByAdmin(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        setExerciseData([]);
        setOffset(0);
        await handleGetExerciseList({ reset: true, forceOffset: 0 });
        handleClearSearch();
        setSelectedItems([]);
        toastr.success(response?.settings?.message);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteLibrary = (id) => {
    SweetDelete({
      title: "Are you sure?",
      text: "You want to delete exercise?",
      icon: "warning",
      onConfirm: () => handleConfirmDelete(id),
    });
    return;
  };

  const [showEditScreen, setShowEditScreen] = useState({
    show: false,
    value: "",
  });

  useEffect(() => {
    totalRecords && toastr.success(`Total records found: ${totalRecords}`);
  }, [totalRecords]);

  useEffect(() => {
    handleGetExerciseList();
  }, [offset, debouncedInput, level, equipment, targetBody, category, tags]);

  const handleGetExerciseList = async ({
    reset = false,
    forceOffset = null,
  } = {}) => {
    if (loading) return;
    setLoading(true);

    const currentOffset =
      forceOffset !== null ? forceOffset : reset ? 0 : offset;

    if (currentOffset === 0) {
      setOffset(0);
    }

    let params = {
      limit,
      offset: currentOffset,
      exercise: debouncedInput,
      level: level?.value,
      equipment: equipment.map((item) => item.value).join(","),
      bodyPart: targetBody.map((item) => item.value).join(","),
      category: category.map((item) => item.value).join(","),
      tag: tags.map((item) => item.value).join(","),
    };

    try {
      const response = await getExerciseList(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data;

        if (currentOffset === 0) {
          setExerciseData(responseData);
        } else {
          setExerciseData((prev) => [...prev, ...responseData]);
        }

        setTotalRecords(response?.settings?.total_records);
      } else {
        setExerciseData([]);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleNextScroll = () => {
    if (loading) return;
    setOffset((prev) => prev + 1);
  };

  const onChangeLevel = (selectedOption) => {
    setLevel(selectedOption);
    setOffset(0);
  };

  const onChangeEquipment = (selectedOption) => {
    setEquipment(selectedOption);
    setOffset(0);
  };

  const onChangeTargetBody = (selectedOption) => {
    setTargetBody(selectedOption);
    setOffset(0);
  };

  const onChangeCategory = (selectedOption) => {
    setCategory(selectedOption);
    setOffset(0);
  };

  const onChangeTags = (selectedOption) => {
    setTags(selectedOption);
    setOffset(0);
  };

  const handleCancel = () => {
    setSelectedItems([]);
  };

  const levelOptions = [
    { value: "", label: "Select Level" },
    { value: "Basic", label: "Basic" },
    { value: "Moderate", label: "Moderate" },
    { value: "Advance", label: "Advance" },
    { value: "All Levels", label: "All Levels" },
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
    setOffset(0);
    setSearchKey("");
    setLevel("");
    setEquipment([]);
    setTargetBody([]);
    setCategory([]);
    setTags([]);
  };

  return (
    <div className="mx-auto ">
      {showEditScreen.show ? (
        <div
          style={{
            width: "-webkit-fill-available",
            height: "100vh",
            position: "fixed",
            top: 0,
            backgroundColor: "#fff",
            zIndex: 99,
            transform: showEditScreen ? "translateX(0)" : "translateX(100vw)",
            transition: showEditScreen
              ? "transform 0.5s ease-in-out"
              : "transform 0.5s ease-in-out",
            // padding: "2rem",
          }}
        >
          <ModalEditExerciseRight
            // onBack={() => setShowEditScreen(false)}
            showEditScreen={showEditScreen}
            setShowEditScreen={setShowEditScreen}
            handleGetExerciseList={handleGetExerciseList}
            setOffset={setOffset}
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
                <div className="flex gap-1 mt-4 mr-4">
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
                <div
                  className="flex justify-between items-center hover:brightness-110 transition-all duration-200 bg-[#6967ce] sm:mt-3 text-white font-muli px-[18px] py-[10px] rounded text-[14px] cursor-pointer gap-2 font-semibold"
                  onClick={() => navigate(ROUTES.EXERCISE_ADD)}
                >
                  <div>
                    <FaPlus />
                  </div>
                  <div>Create New Exercise</div>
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

            <div className="flex gap-1 mt-7">
              <button>
                <div className="w-[120px] hover:brightness-110 transition-all duration-200 items-center bg-[#28AFD0]  text-white font-muli px-[22px] py-[11px] rounded text-[14px] cursor-pointer  font-semibold">
                  <div>Search</div>
                </div>
              </button>

              <button onClick={() => handleClearSearch()}>
                <div className="w-[130px] hover:brightness-110 transition-all duration-200  items-center bg-[#464855]  text-white font-muli px-[22px] py-[11px] rounded text-[14px] cursor-pointer  font-semibold">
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
                          setShowEditScreen({
                            show: true,
                            value: category.vExerciseName,
                            id: category.iExercisesId,
                          });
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
                    <div className="flex justify-between items-center gap-2">
                      <div
                        className="font-muli  text-[#6B6F80] overflow-ellipsis overflow-hidden whitespace-nowrap"
                        style={{ fontSize: "14px", fontWeight: 700 }}
                      >
                        {category.vExerciseName}
                      </div>
                      <div>
                        <BiEdit
                          onClick={() =>
                            setEditModalData({
                              show: true,
                              key: "ExerciseName",
                              details: category,
                            })
                          }
                          size={16}
                          color="#6b6F80"
                          className="cursor-pointer"
                        />
                      </div>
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
                          {category.eExerciseLevel}
                        </span>
                      </div>
                      <BiEdit
                        onClick={() =>
                          setEditModalData({
                            show: true,
                            key: "Level",
                            details: category,
                          })
                        }
                        size={15}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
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
                          {category.equipmentName}
                        </span>
                      </div>
                      <BiEdit
                        onClick={() =>
                          setEditModalData({
                            show: true,
                            key: "equipment",
                            options: equipmentOptions,
                            details: category,
                          })
                        }
                        size={15}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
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
                          {category.bodyPartName}
                        </span>
                      </div>
                      <BiEdit
                        onClick={() =>
                          setEditModalData({
                            show: true,
                            key: "bodyPart",
                            options: bodyPartOptions,
                            details: category,
                          })
                        }
                        size={15}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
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
                          {category.tagName}
                        </span>
                      </div>
                      <BiEdit
                        onClick={() =>
                          setEditModalData({
                            show: true,
                            key: "tag",
                            options: tagOptions,
                            details: category,
                          })
                        }
                        size={15}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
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
                          setEditModalData({
                            show: true,
                            key: "category",
                            options: categoryOptions,
                            details: category,
                          })
                        }
                        size={15}
                        className="text-[#6B6F80] opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex justify-between">
                      <div
                        onClick={() => {
                          if (selectedItems.includes(category.iExercisesId)) {
                            setSelectedItems((prev) =>
                              prev.filter((i) => i !== category.iExercisesId)
                            );
                          } else {
                            setSelectedItems((prev) => [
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
             ? "bg-[#5ed84f] w-9 h-9"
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
                          onClick={() =>
                            handleDeleteLibrary(category.iExercisesId)
                          }
                          className="p-2.5 rounded bg-[#FA626B] text-white hover:brightness-110 transition-all duration-200"
                        >
                          <RiDeleteBinLine size={16} />
                        </button>
                        <button
                          onClick={() =>
                            // navigate(`/exercise/editexerciselibrary/${index}`)
                            navigate(ROUTES.EXERCISE_ADD, {
                              state: category,
                            })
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
            {isSearching !== 0 && exerciseData.length == 0 && (
              <div className="flex justify-center text-[24px] font-normal font-comfortaa text-[#464855]">
                No record found matching your criteria.
              </div>
            )}
          </InfiniteScroll>

          {editModalData.show && (
            <ModalEditExercise
              editModalData={editModalData}
              setEditModalData={setEditModalData}
              handleGetExerciseList={handleGetExerciseList}
              setOffset={setOffset}
            />
          )}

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
