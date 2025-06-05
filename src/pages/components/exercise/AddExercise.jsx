import React, { useState } from "react";
import thumbnail from "../../../assets/thumbnail.png";
import { FiUploadCloud } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RxCross2 } from "react-icons/rx";
import { LiaCheckSolid } from "react-icons/lia";
import CustomSelect from "../common/CustomSelect";
import {
  addExercise,
  getTagMasters,
  handleFetchBodyPartData,
  handleFetchEquipmentData,
} from "@/services/APIClient";
import { Controller, useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";
import { SETTINGS } from "@/utils/statusCodes";
import { useEffect } from "react";
import { showAlert } from "@/utils/sweetAlert";

export default function AddExercise() {
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Subscribers");
  const [selectedStatus, setSelectedStatus] = useState("Active");
  const [selectedNotification, setSelectedNotification] = useState("No");

  const [equipmentOptions, setEquipmentOptions] = useState([]);
  const [bodyPartOptions, setBodyPartOptions] = useState([]);
  const [tagOptions, setTagOptions] = useState([]);
  //get equipment list api call
  useEffect(() => {
    getEquipmentData();
  }, []);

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

  //get bodypart api call
  useEffect(() => {
    getBodyPartData();
  }, []);

  const getBodyPartData = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await handleFetchBodyPartData(params);
      console.log("API Response:", response);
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

  //get Tags api call
  useEffect(() => {
    TagMasters();
  }, []);

  const TagMasters = async () => {
    let params = { limit: "", offset: "" };

    try {
      var response = await getTagMasters(params);
      console.log("API Response:", response);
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

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };
  const handleAccessLevelChange = (e) => {
    setSelectedAccessLevel(e.target.value);
  };
  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };
  const handleNotificationChange = (e) => {
    setSelectedNotification(e.target.value);
  };
  const {
    register: registerExercise,
    handleSubmit: handleSaveExercise,
    control: controlExercise,
    setValue: setExerciseValue,
    formState: { errors: addExerciseErrors },
  } = useForm();
  const onSubmit = async (data) => {
    console.log("Form data:", data);

    const {
      exerciseName,
      category,
      equipment,
      bodyPart,
      tag,
      selectedLevel,
      selectedAccessLevel,
      selectedStatus,
      description,
    } = data;
    const formData = new FormData();

    formData.append("exerciseName", exerciseName);
    formData.append("exeCategory", category);
    formData.append("equipments", equipment);
    formData.append("bodyarts", bodyPart);
    formData.append("tags", tag);
    formData.append("level", selectedLevel);
    formData.append("accesslevel", selectedAccessLevel);
    formData.append("status", selectedStatus);
    formData.append("notification", selectedNotification);
    formData.append("exeDiscribtion", description || "");

    // try {
    //   const response = await editAdminProfile(formData);
    //   if (response?.settings?.success == SETTINGS.ONE) {
    //     setImageBinary(null);
    //     fetchProfileData();
    //   }
    // } catch (error) {}
  };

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
  const equipment = [
    { value: "Abdominal Bench", label: "abdominalBench" },
    { value: "fruit", label: "Fruit" },
    { value: "vanilla", label: "Vanilla" },
    { value: "mango", label: "Mango" },
    { value: "strawberry", label: "Strawberry" },
    { value: "darkchocolate", label: "DarkChocolate" },
    { value: "kuafachocolate", label: "KunafaChocolate" },
    { value: "food", label: "Food" },
    { value: "icecake", label: "IceCake" },
  ];

  const addExerciseData = async () => {
    try {
      const response = await addExercise();
      if (response?.settings?.success == SETTINGS.ONE) {
        const { exerciseName, exeCategory, equipments, bodyarts, tags } =
          response?.data;
        setExerciseValue("exerciseName", exerciseName);
        setExerciseValue("category", exeCategory);
        setExerciseValue("equipment", equipments);
        setExerciseValue("bodyPart", bodyarts);
        setExerciseValue("tag", tags);
        setImageSrc(vImage);
        setImageFile(vImage);
        // dispatch(handlelogin({ ...userInfo, image: vImage }));
      }
    } catch (error) {}
  };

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
        className="bg-[#fff] rounded shadow-xl p-6 -mt-10 mx-6 flex flex-col md:justify-between lg:justify-between sm:flex-row "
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

      <div className="bg-[#fff] rounded shadow-xl  p-6 my-5  mx-6 ">
        <form onSubmit={handleSaveExercise(onSubmit)}>
          <div className="grid grid-cols-12 md:gap-x-12 lg:gap-x-12 gap-y-4">
            <div className="col-span-12 lg:col-span-5">
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.8px", fontWeight: "400" }}
                >
                  Exercise Name<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  id="username"
                  type="text"
                  placeholder="Exercise Name"
                  className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none"
                  {...registerExercise(
                    "exerciseName",
                    validationRules.exerciseName
                  )}
                  onInput={cleanInputSpaces}
                />
                {addExerciseErrors.exerciseName && (
                  <p className="text-red-500 text-sm mt-1">
                    {addExerciseErrors.exerciseName.message}
                  </p>
                )}
              </div>

              <div className="  mt-4 " />

              <div>
                <div
                  className="text-[#2b335e] font-muli "
                  style={{ fontSize: "18.8px", fontWeight: "400" }}
                >
                  Description{" "}
                </div>
                <textarea
                  className="w-full border-[1px] border-solid rounded mt-2 p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none placeholder:text-[#9CA3AF]"
                  id="description"
                  placeholder="Enter description"
                  rows="4"
                  {...registerExercise("description")}
                />
                {/* {errors.username && (
          <p className="text-[#fa626b] text-sm mt-1">
            {errors.username.message}
          </p>
        )} */}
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
                  {["Basic", "Moderate", "Advance", "All Levels"].map(
                    (level) => (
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
                    )
                  )}
                </div>
              </div>
              <div className="mt-4 " />

              <div className="mt-4" />
              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "18.8px", fontWeight: "400" }}
                >
                  Access Level<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <div className="flex gap-6 mt-2">
                  {["Subscribers", "Free"].map((level) => (
                    <label
                      key={level}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                    >
                      <input
                        type="radio"
                        value={level}
                        checked={selectedAccessLevel === level}
                        onChange={handleAccessLevelChange}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4 " />
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Status<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <div className="flex gap-6 mt-2">
                {["Active", "Inactive"].map((level) => (
                  <label
                    key={level}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
             font-muli"
                  >
                    <input
                      type="radio"
                      value={level}
                      checked={selectedStatus === level}
                      onChange={handleStatusChange}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4" />
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.8px", fontWeight: "400" }}
              >
                Allow Notification?
                <span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <div className="flex gap-6 mt-2">
                {["Yes", "No"].map((level) => (
                  <label
                    key={level}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                  >
                    <input
                      type="radio"
                      value={level}
                      checked={selectedNotification === level}
                      onChange={handleNotificationChange}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
              <div className="mt-8" />
              <Button
                type="submit"
                className={` !px-6 !py-6  gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded`}
              >
                Save
                <LiaCheckSolid />
              </Button>

              <Button
                type="submit"
                className={` !px-6 !py-6 ml-1 gap-2
                  text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                 focus:shadow-none hover:bg-[#FA626B] font-muli   rounded`}
              >
                Cancel
                <RxCross2 />
              </Button>
            </div>

            <div className="col-span-12 lg:col-span-3">
              <div>
                <div className="mt-2">
                  <Controller
                    name="category"
                    control={controlExercise}
                    rules={{
                      required: "Category is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Category"
                          placeholder="Please Select Category"
                          options={options}
                          isMulti
                          hideSelectedOptions={false}
                          isAstrick
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div className="mt-2">
                  <Controller
                    name="equipment"
                    control={controlExercise}
                    rules={{
                      required: "Equipment is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Equipment"
                          placeholder="Please Select Equipment"
                          options={equipmentOptions}
                          isMulti
                          hideSelectedOptions={false}
                          isAstrick
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>
              </div>
              <div className="mt-4 " />

              <div>
                <div className="mt-2">
                  <Controller
                    name="bodyPart"
                    control={controlExercise}
                    rules={{
                      required: "Body Part is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Body Part"
                          placeholder="Please Select Body Part"
                          options={bodyPartOptions}
                          isMulti
                          hideSelectedOptions={false}
                          isAstrick
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>
              </div>
              <div className="mt-4 " />
              <div>
                <div className="mt-2">
                  <Controller
                    name="tag"
                    control={controlExercise}
                    rules={{
                      required: "Tag is required",
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          label="Tag"
                          placeholder="Please Select Tag"
                          options={tagOptions}
                          isMulti
                          hideSelectedOptions={false}
                          isAstrick
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>
              </div>
              <div className="mt-4" />
              <div className="mb-16" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
