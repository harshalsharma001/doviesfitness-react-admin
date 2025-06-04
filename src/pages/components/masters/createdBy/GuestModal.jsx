import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { validationRules } from "@/utils/validationRules";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FiCheckSquare, FiUploadCloud } from "react-icons/fi";
import { cleanInputSpaces } from "@/utils/constants";
import CropperModal from "../../common/CropperModal";
import { RxCross2 } from "react-icons/rx";
import { showAlert } from "@/utils/sweetAlert";
import { addGuestMasters, updateGuestMasters } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";

export default function GuestModal({
  guestModal,
  setGuestModal,
  guestMasters,
}) {
  console.log(guestModal, "guestModal");
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });
  const [isActive, setIsActive] = useState(true);
  const [mediaType, setMediaType] = useState([
    { id: Date.now(), type: "", title: "" },
  ]);

  const socialMediaOptions = [
    { label: "Facebook", value: "Facebook" },
    { label: "Instagram", value: "Instagram" },
    { label: "Tiktok", value: "Tiktok" },
    { label: "Youtube", value: "Youtube" },
    { label: "Twitter", value: "Twitter" },
  ];

  useEffect(() => {
    if (guestModal.isEdit) {
      const data = guestModal.item;
      setImageSrc(data?.vGuestImage);
      setValue("guestName", data?.vGuestName);
      setValue("subTitle", data?.vSubTitle);
      setIsActive(data?.eStatus == "Active" ? true : false);

      // set socialMediaOptions
      const types = data?.social_media_type?.split(",");
      const titles = data?.social_media_username?.split(",");

      const combinedMedia = types?.map((type, index) => ({
        id: Date.now() + index, // unique id
        type: type.trim(),
        title: (titles[index] || "").trim(),
      }));
      combinedMedia && setMediaType(combinedMedia);
    }
  }, [guestModal.isEdit]);

  const handleCloseModal = () => {
    setGuestModal((pre) => ({ ...pre, show: false, isEdit: false }));
    setImageSrc(null);
    setMediaType([{ id: Date.now(), type: "", title: "" }]);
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

  const handleAddMedia = () => {
    if (mediaType.length > 9) {
      return;
    }
    setMediaType((pre) => [...pre, { id: Date.now(), type: "", title: "" }]);
  };

  const handleRemoveMedia = (id) => {
    setMediaType((pre) => pre.filter((val) => val.id !== id));
  };

  const handleChange = (val, type, id) => {
    setMediaType((prev) => {
      return prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [type === "text" ? "title" : "type"]: val,
            }
          : item
      );
    });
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
          if (width < 320 || height < 320) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 320 X 320 dimensions image.",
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

  const handleAddGuest = async (data) => {
    if (!imageSrc) {
      showAlert({
        title: "Oops!",
        text: "Please Select Image",
        icon: "error",
      });
      return;
    }

    if (mediaType.length == 1) {
      for (let item of mediaType) {
        if (!item.type.trim() && item.title.trim()) {
          showAlert({
            title: "Error",
            text: "Please select social media type field",
            icon: "error",
          });
          return;
        }

        if (!item.title.trim() && item.type.trim()) {
          showAlert({
            title: "Error",
            text: "Please fill username field",
            icon: "error",
          });
          return;
        }
      }
    }

    if (mediaType.length > 1) {
      for (let item of mediaType) {
        if (!item.type.trim()) {
          showAlert({
            title: "Error",
            text: "Please select social media type field",
            icon: "error",
          });
          return;
        }
        if (!item.title.trim()) {
          showAlert({
            title: "Error",
            text: "Please fill username field",
            icon: "error",
          });
          return;
        }
      }
    }

    const type = mediaType
      .map((val) => val.type)
      .filter((val) => val !== "")
      .join(",");
    const userName = mediaType
      .map((val) => val.title)
      .filter((val) => val !== "")
      .join(",");
    const formaData = new FormData();

    guestModal.isEdit &&
      formaData.append("iDeviosGuestId", guestModal.item.iDeviosGuestId);
    formaData.append("vGuestName", data.guestName);
    formaData.append("vSubTitle", data.subTitle);
    formaData.append("eStatus", isActive ? "Active" : "Inactive");
    formaData.append("eUsername", userName);
    formaData.append("eSocialMediaType", type);
    formaData.append("image", imageFile);

    try {
      const response = !guestModal.isEdit
        ? await addGuestMasters(formaData)
        : await updateGuestMasters(formaData);

      if (!response) {
        return;
      }

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        guestMasters();
        handleCloseModal();
      } else {
        showAlert({
          title: "Error",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {}
  };

  return (
    <div>
      <Dialog open={guestModal?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[510px] w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              {!guestModal.isEdit ? "Add New" : "Update"}
            </DialogTitle>
          </DialogHeader>

          <div
            className="border-2 border-dashed border-[#0500ff] bg-[#f4f5fa] flex items-center justify-center rounded cursor-pointer w-full max-w-[316px] aspect-[1/1] mx-auto"
            onClick={() => (!imageSrc ? fileInputRef.current?.click() : null)}
          >
            {!imageSrc ? (
              <div
                className={`text-gray-500 flex flex-col gap-3 items-center justify-center"
                  `}
              >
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
          <p className="font-muli text-[14px] text-[#6b6f80] text-center">
            Please upload at least 320x320 dimensions image.
          </p>
          {imageSrc && (
            <div className="flex justify-end">
              <button
                className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                onClick={handleRemoveImage}
              >
                <RxCross2 size={16} /> Remove Image
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit(handleAddGuest)}>
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Name
              </div>
              <Input
                type="text"
                placeholder="Guest Name"
                className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("guestName", validationRules.guestName)}
                onInput={cleanInputSpaces}
              />
              {errors.guestName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.guestName.message}
                </p>
              )}
            </div>

            <div>
              <div
                className="text-[#2b335e] font-muli mt-4"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Sub Title
              </div>
              <Input
                type="text"
                placeholder="Sub Title"
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("subTitle", validationRules.subTitle)}
                onInput={cleanInputSpaces}
              />
              {errors.subTitle && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.subTitle.message}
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

            <div
              className="text-[#2b335e] font-muli mt-4"
              style={{ fontSize: "18.2px", fontWeight: "400" }}
            >
              Social Media Type
            </div>
            <table className="border border-collapse table-auto border-[#626e82] mt-2 w-full">
              <tbody>
                {mediaType.map((val, ind) => {
                  return (
                    <tr key={ind}>
                      <td className="p-1 border">
                        <select
                          placeholder="Social Media Account"
                          className="border-1 border-[#cacfe7] rounded p-2 w-full text-[#2b335e] focus:border-[#6967CE] !focus-visible:border-[#6967CE]"
                          value={val.type}
                          onChange={(e) =>
                            handleChange(e.target.value, "type", val.id)
                          }
                        >
                          <option value="">Select</option>
                          {socialMediaOptions.map((val, ind) => (
                            <option value={val.value} key={ind}>
                              {val.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="p-1 border">
                        <Input
                          type="text"
                          placeholder="Username"
                          value={val.title}
                          onChange={(e) =>
                            handleChange(e.target.value, "text", val.id)
                          }
                          key={val.id}
                          onInput={cleanInputSpaces}
                          className="py-5 text-base border-[#cacfe7] pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                        />
                      </td>

                      <td className="p-1 border">
                        {ind == 0 ? (
                          <div
                            className="bg-[#6967CE] text-white px-3 py-3 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
                            onClick={() => handleAddMedia()}
                          >
                            <div>Add More</div>
                          </div>
                        ) : (
                          <div
                            className="bg-[#fa626b] max-w-min px-3 py-2 rounded text-white cursor-pointer font-semibold"
                            onClick={() => handleRemoveMedia(val.id)}
                          >
                            X
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="flex justify-end mt-8 font-muli text-[14px] text-[#fff] font-semibold">
              <button
                className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                type="submit"
              >
                {!guestModal.isEdit ? "Save" : "Update"}
                <FiCheckSquare size={18} />
              </button>
            </div>
          </form>

          <CropperModal
            showCropper={showCropper}
            setShowCropper={setShowCropper}
            handleCropDone={handleCropDone}
            aspectRatio={1 / 1}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
