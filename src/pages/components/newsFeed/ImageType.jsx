import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoMdCheckmark } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "../common/CustomSelect";
import CropperModal from "../common/CropperModal";
import { showAlert } from "@/utils/sweetAlert";
// import Blocker from "../common/Blocker/Blocker";
import { ROUTES } from "@/utils/constants";
import { useNavigate } from "react-router-dom";

export default function ImageType({
  handleCreateFeed,
  createdOptions,
  feedData,
  setCallChildFunction,
}) {
  const navigate = useNavigate();

  const [options, setOptions] = useState({
    type: "square",
    allowComment: "Yes",
    newTag: "Yes",
    allowNotification: "Yes",
    featured: "Yes",
  });

  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  useEffect(() => {
    if (feedData) {
      setOptions({
        type: feedData?.nf_size == "squre" ? "square" : "portrait",
        allowComment: feedData.nf_comment_allow,
        newTag: feedData.nf_IsDisplayNewTag,
        allowNotification: feedData.nf_is_NotificationAllow,
        featured: feedData.nf_is_featured,
      });
      setDescText(feedData.nf_description);
      setSelected([
        { value: feedData.nf_iCreatorId, label: feedData.dg_guest_name },
      ]);
      setImageSrc(feedData.nf_image);
    }
  }, []);

  useEffect(() => {
    if (options.type == "portrait") {
      setAspectRatio(3 / 4);
    } else {
      setAspectRatio(1 / 1);
    }
  }, [options.type]);

  const [selected, setSelected] = useState([]);
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [aspectRatio, setAspectRatio] = useState(1 / 1);
  const [selectError, setSelectError] = useState("");
  const [descText, setDescText] = useState("");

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
          if (width < 444 || height < 444) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 444 X 444 dimensions image.",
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

  const handleCropDone = async (file, url) => {
    setImageSrc(url);
    setImageFile(file);
    setShowCropper(() => ({
      show: false,
      imageSrc: "",
    }));
  };

  const handleAddFeed = async () => {
    if (!imageSrc) {
      showAlert({
        title: "Oops!",
        text: "Please Select Image",
        icon: "error",
      });
      return;
    }
    if (!selected || selected.length === 0) {
      setSelectError("Please select creator");
      return;
    }
    // setCallChildFunction(() => childFunction);

    handleCreateFeed({
      ...options,
      descText,
      imageFile,
      contentType: "image",
      id: selected[0].value,
      feedId: feedData?.nf_news_feed_id || false,
    });
  };

  // const childFunction = () => {
  //   console.log("Child function called from parent!");
  //   setOptions({
  //     type: "square",
  //     allowComment: "Yes",
  //     newTag: "Yes",
  //     allowNotification: "Yes",
  //     featured: "Yes",
  //   });
  //   setImageSrc(null);
  // };

  // useEffect(() => {
  //   setChildFunction(() => childFunction);
  // }, [setChildFunction]);

  const handleCancelClick = () => {
    navigate(ROUTES.NEWS_FEED);
  };

  return (
    <>
      {/* <Blocker /> */}
      <div className="-mt-6 mx-8 my-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          {/* Left Section - Image Upload (4 columns on md+, full width on mobile) */}
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-white p-5 rounded shadow w-full">
              <div
                className="border-2 border-dashed border-[#0500ff] bg-[#f4f5fa] flex items-center justify-center rounded cursor-pointer w-full max-w-[320px] mx-auto"
                onClick={() =>
                  !imageSrc ? fileInputRef.current?.click() : null
                }
              >
                {!imageSrc ? (
                  <div
                    className={`text-gray-500 flex flex-col gap-3 items-center justify-center ${
                      options.type == "square" ? "aspect-[1/1]" : "aspect-[3/4]"
                    }`}
                  >
                    <FiUploadCloud size={70} color="#6967ce" />
                    <p className="text-center font-comfortaa text-[18px] text-[#464855] font-normal mx-2">
                      Please select image to upload
                    </p>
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
              {!imageSrc && (
                <p className="font-muli text-[14px] mt-0.5 mb-6 text-[#6b6f80] mx-auto max-w-[320px]">
                  Please upload at least 444x444 dimensions image.
                </p>
              )}
              {imageSrc && (
                <div className="flex justify-end mt-2">
                  <button
                    className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                    onClick={handleRemoveImage}
                  >
                    <RxCross2 size={16} /> Remove Image
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Section - Form (8 columns on md+, full width on mobile) */}
          <div className="col-span-12 lg:col-span-8 text-[#2b335e] font-muli">
            <div className="bg-white p-4 rounded shadow space-y-4">
              <div className="flex gap-4 text-[14px]">
                <label className="flex items-center gap-2 text-[#2b335e] cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="square"
                    checked={options.type === "square"}
                    onChange={(e) => {
                      setOptions((prev) => ({ ...prev, type: e.target.value }));
                      setImageSrc(null);
                    }}
                  />
                  Square
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="portrait"
                    checked={options.type === "portrait"}
                    onChange={(e) => {
                      setOptions((prev) => ({ ...prev, type: e.target.value }));
                      setImageSrc(null);
                    }}
                  />
                  Portrait
                </label>
              </div>

              {[
                { key: "allowComment", label: "Allow Comment" },
                { key: "newTag", label: "Display New Tag?" },
                { key: "allowNotification", label: "Allow Notification?" },
                { key: "featured", label: "Featured?" },
              ].map(({ key, label }, idx) => (
                <div key={idx}>
                  <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                    {label}
                    {key === "featured" && (
                      <span className="text-[#fa626b]"> *</span>
                    )}
                  </p>
                  <div className="flex gap-4 mt-1">
                    <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                      <input
                        type="radio"
                        name={key}
                        value="Yes"
                        checked={options[key] === "Yes"}
                        onChange={(e) =>
                          setOptions((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }))
                        }
                      />
                      Yes
                    </label>
                    <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                      <input
                        type="radio"
                        name={key}
                        value="No"
                        checked={options[key] === "No"}
                        onChange={(e) =>
                          setOptions((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }))
                        }
                      />
                      No
                    </label>
                  </div>
                </div>
              ))}

              <div>
                <CustomSelect
                  label={"Created By"}
                  placeholder={"Select creator"}
                  isMulti
                  options={selected.length >= 1 ? [] : createdOptions}
                  value={selected}
                  onChange={(selectedOptions) => {
                    const value = Array.isArray(selectedOptions)
                      ? selectedOptions.slice(0, 1)
                      : [selectedOptions];

                    setSelected(value);
                    // ✅ Clear error on selection
                    if (value.length > 0) setSelectError("");
                  }}
                  noOptionsMessage={() =>
                    selected.length >= 1
                      ? "You can select only 1 item"
                      : "No options"
                  }
                />
                {selectError && (
                  <p className="text-sm text-red-500 mt-1">{selectError}</p>
                )}
              </div>

              <div>
                <label className="block font-medium text-[18px] text-[#2b335e] font-muli mb-1">
                  Description
                </label>
                <textarea
                  className="w-full border rounded p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none"
                  placeholder="Description"
                  value={descText}
                  onChange={(e) => setDescText(e.target.value)}
                  rows="4"
                />
              </div>

              <div className="flex gap-2 mt-4 font-muli text-[14px] text-[#fff] font-semibold">
                <button
                  className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                  onClick={handleAddFeed}
                >
                  {feedData ? "Update" : "Save"} <IoMdCheckmark size={22} />
                </button>
                <button
                  className="bg-[#fa626b] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                  onClick={handleCancelClick}
                >
                  Cancel <RxCross2 size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={aspectRatio}
      />
    </>
  );
}
