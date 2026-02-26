import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { IoCloseSharp } from "react-icons/io5";
import { LiaCheckSquareSolid } from "react-icons/lia";
import { Input } from "@/components/ui/input";
import CustomSelect from "../common/CustomSelect";
import { validationRules } from "@/utils/validationRules";
import { editExercise } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";

export default function ModalEditExercise({
  editModalData,
  setEditModalData,
  handleGetExerciseList,
  setOffset,
}) {
  const [selectedLevel, setSelectedLevel] = useState("Basic");

  if (!editModalData?.show) return null;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const onValid = async (data) => {
    const postData = new FormData();
    postData.append("id", editModalData.details.iExercisesId);

    switch (editModalData.key) {
      case "ExerciseName":
        postData.append("exerciseName", data.exerciseName);
        break;

      case "Level":
        postData.append("level", data.level);
        break;

      case "equipment":
        postData.append(
          "equipments",
          data.equipment.map((item) => item.value).join(",")
        );
        break;

      case "bodyPart":
        postData.append(
          "bodyParts",
          data.bodyPart.map((item) => item.value).join(",")
        );
        break;

      case "tag":
        postData.append("tags", data.tag.map((item) => item.value).join(","));
        break;

      case "category":
        postData.append(
          "exeCategory",
          data.category.map((item) => item.value).join(",")
        );
        break;

      default:
        break;
    }

    try {
      const response = await editExercise(postData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setOffset(0);
        await handleGetExerciseList({ reset: true, forceOffset: 0 });
        handleClose();
      } else {
        toastr.success(response?.settings?.message);
      }
    } catch (error) {}
  };

  useEffect(() => {
    const data = editModalData.details;
    const allOptions = editModalData?.options;

    if (data) {
      switch (editModalData.key) {
        case "ExerciseName":
          setValue("exerciseName", data.vExerciseName);
          break;

        case "Level":
          setValue("level", data.eExerciseLevel);
          setSelectedLevel(data.eExerciseLevel);
          break;

        case "equipment":
          var selectedIds = data.vEquipment.split(",");
          var selectedOptions = allOptions.filter((option) =>
            selectedIds.includes(option.value)
          );
          setValue("equipment", selectedOptions);
          break;

        case "bodyPart":
          var selectedIds = data.vBodyPart.split(",");
          var selectedOptions = allOptions.filter((option) =>
            selectedIds.includes(option.value)
          );
          setValue("bodyPart", selectedOptions);
          break;

        case "tag":
          var selectedIds = data.vTag.split(",");
          var selectedOptions = allOptions.filter((option) =>
            selectedIds.includes(option.value)
          );
          setValue("tag", selectedOptions);
          break;

        case "category":
          var selectedIds = data.vExerciseCategory.split(",");
          var selectedOptions = allOptions.filter((option) =>
            selectedIds.includes(option.value)
          );
          setValue("category", selectedOptions);
          break;

        default:
          break;
      }
    }
  }, [editModalData]);

  const onError = (error) => {};

  const renderField = () => {
    switch (editModalData.key) {
      case "ExerciseName":
        return (
          <>
            <label className="text-sm font-muli text-[#2b335e] font-normal">
              Exercise Name<span className="text-[#FA626B] ml-1.5">*</span>
            </label>
            <Input
              {...register("exerciseName", validationRules.exerciseName)}
              placeholder="Exercise Name"
              className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded
            text-slate-950 placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
            />
            {errors.exerciseName && (
              <p className="text-[#FF0000] text-sm mt-1">
                {errors.exerciseName.message}
              </p>
            )}
          </>
        );

      case "Level":
        return (
          <>
            <label className="text-sm font-muli text-[#2b335e] font-normal">
              Level
            </label>
            <div className="flex gap-3 flex-wrap mt-2">
              {["Basic", "Moderate", "Advance", "All Levels"].map((level) => (
                <label
                  key={level}
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    value={level}
                    checked={selectedLevel === level}
                    onChange={() => {
                      setSelectedLevel(level);
                      setValue("level", level);
                    }}
                    className="accent-[#007bff]"
                  />
                  <span>{level}</span>
                </label>
              ))}
            </div>
            {errors.level && (
              <p className="text-[#FF0000] text-sm mt-1">
                {errors.level.message}
              </p>
            )}
          </>
        );

      case "equipment":
      case "bodyPart":
      case "tag":
      case "category":
        const label =
          editModalData.key === "equipment"
            ? "Equipment"
            : editModalData.key === "bodyPart"
            ? "Body Part"
            : editModalData.key === "tag"
            ? "Tags"
            : "Category";

        return (
          <>
            <label className="text-sm font-muli text-[#2b335e] font-normal mb-1 block">
              {label}
              <span className="text-[#FA626B] ml-1.5">*</span>
            </label>
            <Controller
              name={editModalData.key}
              control={control}
              rules={{ required: `${label} is required` }}
              render={({ field, fieldState }) => (
                <>
                  <CustomSelect
                    placeholder={`Please Select ${label}`}
                    options={editModalData.options}
                    isMulti
                    hideSelectedOptions={false}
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
          </>
        );

      default:
        return null;
    }
  };

  const handleClose = () => {
    setEditModalData({ show: false, key: null, options: [] });
    reset();
  };

  if (!editModalData?.show) return null;

  return (
    <div
      onClick={() => handleClose()}
      className="fixed inset-0 z-50 flex justify-center items-start px-5 py-20 bg-opacity-60 overflow-y-auto"
      style={{ backgroundColor: "rgb(0, 0, 0, 0.6)" }}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit(onValid, onError)}
        className="bg-white w-full max-w-[500px] rounded shadow-lg p-5"
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-semibold text-[#464855] font-comfortaa">
            Edit Exercise
          </h2>
          <button
            type="button"
            onClick={() => handleClose()}
            className="text-gray-500 hover:text-gray-700"
          >
            <IoCloseSharp size={18} />
          </button>
        </div>

        <div className="mx-1">{renderField()}</div>

        <div className="flex justify-end mt-10">
          <button
            className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer text-sm"
            type="submit"
          >
            Update <LiaCheckSquareSolid size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}
