import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addExerciseCategory,
  editExerciseCategory,
} from "@/services/APIClient";
import { showAlert } from "@/utils/sweetAlert";
import { validationRules } from "@/utils/validationRules";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FiCheckSquare, FiUploadCloud } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import toastr from "toastr";
import CropperModal from "../common/CropperModal";
import { RxCross2 } from "react-icons/rx";
import { SETTINGS } from "@/utils/statusCodes";
import { cleanInputSpaces } from "@/utils/constants";

export default function ModalExerciseCategory({
  modalStatus,
  setModalStatus,
  getExerciseCategoryData,
  offset,
  setOffset,
  setExerciseCategory,
  setRefreshKey,
}) {
  const [access, setAccess] = useState("Admin only");
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (modalStatus?.isEdit) {
      setValue("categoryName", modalStatus?.item?.vDisplayName);
      setAccess(
        modalStatus?.item?.allowAccess == "1" ? "Admin only" : "All users"
      );
      setImageSrc(modalStatus?.item?.vImage);
    }
  }, [modalStatus?.isEdit]);

  const handleAccess = (e) => {
    setAccess(e.target.value);
  };

  const closeModal = () => {
    setModalStatus({ show: false });
    setImageSrc("");
    reset();
  };

  const handleCropDone = async (file, url) => {
    setImageSrc(url);
    setImageFile(file);
    setShowCropper(() => ({
      show: false,
      imageSrc: "",
    }));
  };

  const onValid = (data) => {
    if (!imageSrc) {
      showAlert({
        title: "error",
        text: "Exercise category image is required",
        icon: "error",
      });
      return;
    }

    handleAddExerciseCategory(data);
  };

  const handleImageChange = (event) => {
    const fileInput = event.target;
    const file = fileInput.files[0];

    if (file) {
      const fileUrl = URL.createObjectURL(file);

      // Run only in the browser
      if (typeof window !== "undefined") {
        const img = document.createElement("img");
        img.src = fileUrl;

        img.onload = () => {
          const { width, height } = img;

          // Validate image dimensions
          if (width < 640 || height < 640) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 640 X 640 dimensions image.",
              icon: "error",
            });

            setShowCropper({
              show: false,
              imageSrc: "",
            });
            fileInput.value = "";
            return;
          }

          // Set the image for cropping or further processing
          setShowCropper({
            show: true,
            imageSrc: fileUrl,
          });

          // Reset file input value to allow reselecting the same file
          fileInput.value = "";
        };

        img.onerror = () => {
          fileInput.value = "";
        };
      }
    } else {
      fileInput.value = "";
    }
  };

  const handleRemoveImage = () => {
    setImageSrc(null);
  };

  const onError = (errors) => {
    if (errors.categoryName) {
      toastr.error("Please fill required fields before proceeding.");
    }
  };

  const handleAddExerciseCategory = async (data) => {
    const formData = new FormData();

    if (modalStatus.isEdit) {
      formData.append("catId", modalStatus?.item?.iExerciseCategoryId);
      formData.append("catName", data.categoryName);
    } else {
      formData.append("exerciseCategoryName", data.categoryName);
    }
    formData.append("thumbnail", imageFile);
    formData.append("allowAccess", access == "Admin only" ? 1 : 2);

    try {
      const response = modalStatus.isEdit
        ? await editExerciseCategory(formData)
        : await addExerciseCategory(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        // setOffset(0);
        // setExerciseCategory([]);
        if (offset === 0) {
          setExerciseCategory([]);
          setRefreshKey((prev) => prev + 1); // force re-fetch
        } else {
          setExerciseCategory([]);
          setOffset(0); // triggers useEffect when offset changes
        }
        // await getExerciseCategoryData({ reset: true });
        closeModal();
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {}
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  if (!modalStatus.show) return null;

  return (
    <div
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
              fontSize: "18px",
            }}
          >
            {!modalStatus.isEdit
              ? "Create New Exercise Category"
              : "Edit Exercise Category"}
          </div>
          <button
            onClick={closeModal}
            className="text-gray-500 hover:text-gray-700 font-bold"
          >
            <IoCloseSharp size={18} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit(onValid, onError)}
          onKeyDown={handleKeyDown}
        >
          <>
            <div className="flex justify-center items-center ">
              <div
                className="aspect-[1/1] w-full max-w-[340px] border-2 border-dashed bg-[#f4f5fa] border-[#6967ce]  mt-4 flex flex-col items-center justify-center text-center"
                onClick={() =>
                  !imageSrc ? fileInputRef.current?.click() : null
                }
              >
                {!imageSrc ? (
                  <div>
                    <FiUploadCloud size={70} color="#6967ce" />
                  </div>
                ) : (
                  <img src={imageSrc} alt="loading" />
                )}

                {/* Hidden file input */}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />
              </div>
            </div>

            {imageSrc ? (
              <div className="flex justify-end mt-3 max-w-[340px] m-auto">
                <button
                  className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                  onClick={handleRemoveImage}
                >
                  <RxCross2 size={16} /> Remove Image
                </button>
              </div>
            ) : (
              <div
                className="text-[#6B6F80] font-muli flex items-center justify-center mt-2"
                style={{ fontSize: "12px", fontWeight: 400 }}
              >
                Please upload at least 640 X 640 dimensions image.
              </div>
            )}

            <div>
              <div
                className="text-[#2b335e] font-muli mt-3"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Category Name<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <Input
                id="categoryName"
                type="text"
                placeholder="Exercise category"
                onInput={cleanInputSpaces}
                onKeyDown={handleKeyDown}
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("categoryName", validationRules.categoryName)}
              />
              {errors.categoryName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.categoryName.message}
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
                type="submit"
                className={` !px-3 !py-5.5  gap-2 flex justify-end
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded `}
              >
                Save
                <FiCheckSquare size={18} />
              </Button>
            </div>
          </>
        </form>
      </div>

      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={1 / 1}
      />
    </div>
  );
}
