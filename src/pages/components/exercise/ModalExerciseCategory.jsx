import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addExerciseCategory } from "@/services/APIClient";
import { showAlert } from "@/utils/sweetAlert";
import { validationRules } from "@/utils/validationRules";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FiUploadCloud } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { LiaCheckSquareSolid } from "react-icons/lia";
import toastr from "toastr";
import "toastr/build/toastr.min.css";

export default function ModalExerciseCategory({
  showModal,
  setShowModal,
  modalType,
  getExerciseCategoryData,
}) {
  const [access, setAccess] = useState("Admin only");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (!showModal) return null;
  const handleAccess = (e) => {
    setAccess(e.target.value);
  };

  const onValid = (data) => {
    console.log("Form data:", data);
    toastr.success("Category created successfully!");
  };

  const onError = (errors) => {
    if (errors.categoryname) {
      toastr.options = {
        closeButton: false,
        positionClass: "toast-top-center",
        timeOut: 3000,
      };
      toastr.error("Please fill required fields before proceeding.");
    }
  };

  //addExerciseCategory
  const handleAddExerciseCategory = async (data) => {
    const formData = new FormData();
    formData.append("exerciseCategoryName", data.categoryname);
    formData.append("thumbnail", options.imageFile);
    formData.append("allowAccess", isActive ? "Active" : "Inactive");

    try {
      const response = await addExerciseCategory(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        getExerciseCategoryData();
        setShowModal(false);
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {}
  };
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
        <div className="flex justify-between  mb-4">
          <div
            style={{
              color: "#464855",
              fontFamily: "Comfortaa",
              fontWeight: 400,
              fontSize: "20px",
            }}
          >
            {modalType === "add"
              ? "Create New Exercise Category"
              : "Edit Exercise Category"}
          </div>
          <button
            onClick={() => setShowModal(false)}
            className="text-gray-500 hover:text-gray-700 font-bold"
          >
            <IoCloseSharp size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit(onValid, onError)}>
          <>
            <div className="flex justify-center items-center ">
              <div
                className=" w-full max-w-[21rem] border-2 border-dashed bg-[#f4f5fa] border-[#6967ce]  mt-4 flex flex-col items-center justify-center text-center"
                style={{ minHeight: "350px" }}
              >
                <FiUploadCloud size={65} color="#6967ce" />
              </div>
            </div>
            <div
              className="text-[#6B6F80] font-muli flex items-center justify-center mt-5"
              style={{ fontSize: "12px", fontWeight: 400 }}
            >
              {" "}
              Please upload at least 640 X 640 dimensions image.
            </div>

            <div>
              <div
                className="text-[#2b335e] font-muli mt-2"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Category Name<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <Input
                id="categoryname"
                type="text"
                placeholder="Exercise category"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("categoryname", validationRules.categoryName)}
              />
              {errors.categoryname && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.categoryname.message}
                </p>
              )}
            </div>
            <div>
              <div
                className="text-[#2b335e] font-muli mt-5"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Allow Access
              </div>
              <div className="flex gap-4 flex-wrap mt-2">
                {["Admin only", "All users"].map((Access) => (
                  <label
                    key={Access}
                    className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                  >
                    <input
                      type="radio"
                      value={Access}
                      checked={access === Access}
                      onChange={handleAccess}
                      className="accent-[#007bff] w-3.5 h-3.5"
                    />
                    <span>{Access}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end mt-10 mb-1">
              <Button
                onClick={() => handleAddExerciseCategory()}
                type="submit"
                className={` !px-3 !py-5.5  gap-2 flex justify-end
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded `}
              >
                Save
                <LiaCheckSquareSolid size={25} />
              </Button>
            </div>
          </>
          {/* <CropperModal
            showCropper={showCropper}
            setShowCropper={setShowCropper}
            handleCropDone={handleCropDone}
            aspectRatio={aspectRatio}
          /> */}
        </form>
      </div>
    </div>
  );
}
