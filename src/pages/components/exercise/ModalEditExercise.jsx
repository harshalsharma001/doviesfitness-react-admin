import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";
import { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { LiaCheckSquareSolid } from "react-icons/lia";
import CustomSelect from "../common/CustomSelect";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";
import { handleAddEquipmentMaster } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { showAlert } from "@/utils/sweetAlert";
export default function ModalEditExercise({
  showModal,
  setShowModal,
  editKey,
}) {
  const onValid = () => {
    toastr.success("Updated successfully.");
    toastr.success("Total records found: 28");
    setShowModal(false);
  };
  toastr.options = {
    positionClass: "toast-top-center",
    hideDuration: 300,
    timeOut: 3000,
  };

  if (!showModal) return null;
  const [selectedLevel, setSelectedLevel] = useState("Basic");
  const [selectedStatus, setSelectedStatus] = useState("Active");
  const [selectedEditStatus, setSelectedEditStatus] = useState("Active");
  const [isActive, setIsActive] = useState(true);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };
  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };
  const handleEditStatusChange = (e) => {
    setSelectedEditStatus(e.target.value);
  };
  const handleAddEquipmentData = async (data) => {
    const formData = new FormData();

    formData.append("vEquipmentName", data.equipmentMasterName);
    formData.append("eStatus", isActive ? "Active" : "Inactive");

    try {
      const response = await handleAddEquipmentMaster(formData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success("Equipment added successfully.");
        setShowModal(false);
      } else {
        console.log("hjfhjfg", response?.settings?.message);

        showAlert({
          title: "Error",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {}
  };
  const handleClick = () => {
    if (editKey === "equipmentMaster") {
      handleSubmit(handleAddEquipmentData)();
    } else {
      onValid();
    }
  };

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
  return (
    <div
      onClick={() => setShowModal(false)}
      className="fixed inset-0 z-50 flex px-[20px] py-[70px] justify-center overflow-y-auto"
      style={{ backgroundColor: "rgb(0, 0, 0, 0.6)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#fff] w-full max-w-[31rem] rounded shadow-lg p-3 h-fit"
      >
        <div className="flex justify-between mb-10">
          {editKey === "equipmentMaster" ? (
            <div
              style={{
                color: "#464855",
                fontFamily: "Comfortaa",
                fontWeight: 400,
                fontSize: "20px",
              }}
            >
              Add Equipment Master
            </div>
          ) : editKey === "editEquipmentMaster" ? (
            <div
              style={{
                color: "#464855",
                fontFamily: "Comfortaa",
                fontWeight: 400,
                fontSize: "20px",
              }}
            >
              Edit Equipment Master
            </div>
          ) : (
            <div
              style={{
                color: "#464855",
                fontFamily: "Comfortaa",
                fontWeight: 400,
                fontSize: "20px",
              }}
            >
              Edit Exercise
            </div>
          )}

          <button
            onClick={() => setShowModal(false)}
            className="text-gray-500 hover:text-gray-700 font-bold"
          >
            <IoCloseSharp size={18} />
          </button>
        </div>

        {/* Use editKey here */}
        {editKey === "ExerciseName" ? (
          <div className="mx-3">
            <div
              className="text-[#2b335e] font-muli"
              style={{ fontSize: "14px", fontWeight: "400" }}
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
        ) : editKey === "Level" ? (
          <div className="mx-3">
            <div
              className="text-[#2b335e] font-muli"
              style={{ fontSize: "14px", fontWeight: "400" }}
            >
              Level<span className="text-[#FA626B] ml-1.5">*</span>
            </div>
            <div className="flex gap-2 flex-wrap mt-2">
              {["Basic", "Moderate", "Advance", "All Levels"].map((level) => (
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
              ))}
            </div>
          </div>
        ) : editKey === "Equipment" ? (
          <div className="mx-3">
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Equipment
                <span className="text-[#fa626b] ml-1.5">*</span>
              </label>
              <CustomSelect
                placeholder="Please Select Equipment"
                options={equipment}
                isMulti
                hideSelectedOptions={false}
              />
            </div>
          </div>
        ) : editKey === "TargetBody" ? (
          <div className="mx-3">
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Body Part
                <span className="text-[#fa626b] ml-1.5">*</span>
              </label>
              <CustomSelect
                placeholder="Please Select Body Part"
                options={equipment}
                isMulti
                hideSelectedOptions={false}
              />
            </div>
          </div>
        ) : editKey === "Tags" ? (
          <div className="mx-3">
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Tags
                <span className="text-[#fa626b] ml-1.5">*</span>
              </label>
              <CustomSelect
                placeholder="Please Select Tags"
                options={equipment}
                isMulti
                hideSelectedOptions={false}
              />
            </div>
          </div>
        ) : editKey === "equipmentMaster" ? (
          <div>
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Equipment Master Name
              </label>
              <Input
                id="equipmentmastername"
                type="text"
                placeholder="Equipment Master Name"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                             text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register(
                  "equipmentMasterName",
                  validationRules.equipmentMasterName
                )}
                onInput={cleanInputSpaces}
              />
              {errors.equipmentMasterName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.equipmentMasterName.message}
                </p>
              )}
            </div>
            <div>
              <p className="text-[#2b335e] font-muli font-normal text-[18px] mt-4">
                {"Status"}
              </p>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                  <input
                    type="radio"
                    name={"isActive"}
                    value="true"
                    checked={isActive}
                    onChange={(e) => setIsActive((prev) => !prev)}
                  />
                  Active
                </label>
                <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                  <input
                    type="radio"
                    name={"isActive"}
                    value="false"
                    checked={!isActive}
                    onChange={(e) => setIsActive((prev) => !prev)}
                  />
                  Inactive
                </label>
              </div>
            </div>
          </div>
        ) : editKey === "editEquipmentMaster" ? (
          <div>
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Equipment Master Name
              </label>
              <Input
                id="equipmentmastername"
                type="text"
                placeholder="Equipment Master Name"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                             text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register(
                  "equipmentMasterName",
                  validationRules.equipmentMasterName
                )}
                onInput={cleanInputSpaces}
              />
              {errors.equipmentMasterName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.equipmentMasterName.message}
                </p>
              )}
            </div>
            <div className="mt-4">
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Status
              </div>
              <div className="flex gap-2 flex-wrap mt-2">
                {["Active", "Inactive"].map((status) => (
                  <label
                    key={status}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                     font-muli"
                  >
                    <input
                      type="radio"
                      value={status}
                      checked={selectedEditStatus === status}
                      onChange={handleEditStatusChange}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{status}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-3">
            <div className="mt-2">
              <label
                className="block  text-[14px] text-[#2b335e] font-muli mb-1"
                style={{ fontWeight: 400 }}
              >
                Category
                <span className="text-[#fa626b] ml-1.5">*</span>
              </label>
              <CustomSelect
                placeholder="Please Select Category"
                options={equipment}
                isMulti
                hideSelectedOptions={false}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end mt-10 mb-1">
          <Button
            onClick={handleClick}
            type="submit"
            className="!px-4 !py-6 gap-2 flex justify-end text-[#fff] text-[14px] font-semibold bg-[#5ED84F] focus:shadow-none hover:bg-[#5ED84F] font-muli rounded hover:brightness-105 transition-all duration-200"
          >
            Yes
            <LiaCheckSquareSolid size={25} />
          </Button>
        </div>
      </div>
    </div>
  );
}
