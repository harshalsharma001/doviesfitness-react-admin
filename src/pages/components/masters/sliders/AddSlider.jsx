import React, { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FiCheckSquare, FiUploadCloud } from "react-icons/fi";
import CropperModal from "../../common/CropperModal";
import { RxCross2 } from "react-icons/rx";
import { showAlert } from "@/utils/sweetAlert";
import { addSlidersData } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";

export default function AddSlider({
  addSlider,
  setAddSlider,
  fetchSliderData,
}) {
  const fileInputRefs = {
    web: useRef(null),
    iPad: useRef(null),
    mobile: useRef(null),
  };

  const [imageType, setImageType] = useState("web");

  const [currentStatus, setCurrentStatus] = useState({
    type: "web",
    ratio: 3 / 2,
  });

  const [imagesSrc, setImagesSrc] = useState({
    web: null,
    iPad: null,
    mobile: null,
  });

  const [imagesFile, setImagesFile] = useState({
    web: null,
    iPad: null,
    mobile: null,
  });

  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  const handleCloseModal = () => {
    setAddSlider({ show: false });
    setImageType("web");
    setImagesSrc({
      web: null,
      iPad: null,
      mobile: null,
    });
  };

  const imageOptions = [
    { value: "web", label: "Web Image" },
    { value: "app", label: "App Image" },
  ];

  const handleChange = (val) => {
    setImageType(val);
    setImagesSrc({
      web: null,
      iPad: null,
      mobile: null,
    });
  };

  const handleImageChange = (event, type, w, h) => {
    switch (type) {
      case "web":
        setCurrentStatus({
          type: "web",
          ratio: 3 / 2,
        });
        break;

      case "iPad":
        setCurrentStatus({
          type: "iPad",
          ratio: 3 / 4,
        });
        break;

      case "mobile":
        setCurrentStatus({
          type: "mobile",
          ratio: 9 / 19,
        });
        break;

      default:
        break;
    }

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
          if (width < w || height < h) {
            showAlert({
              title: "Oops!",
              text: `Image dimensions is not acceptable. Please upload at least ${w} X ${h} dimensions image.`,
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

  const handleRemoveImage = (type) => {
    setImagesSrc((pre) => ({ ...pre, [type]: null }));
  };

  const handleCropDone = async (file, url) => {
    setImagesFile((pre) => ({ ...pre, [currentStatus.type]: file }));
    setImagesSrc((pre) => ({ ...pre, [currentStatus.type]: url }));
    setShowCropper(() => ({
      show: false,
      imageSrc: "",
    }));
  };

  const postSliderData = async () => {
    const postData = new FormData();

    if (currentStatus.type == "web") {
      postData.append("imageType", currentStatus.type);
      postData.append("webImage", imagesFile.web);
    } else {
      postData.append("imageType", "app");
      postData.append("ipadImage", imagesFile.iPad);
      postData.append("mobileImage", imagesFile.mobile);
      return;
    }

    try {
      const response = await addSlidersData(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        fetchSliderData();
        handleCloseModal();
      }
    } catch (error) {}
  };

  const handleSaveImage = () => {
    if (imageType == "web") {
      if (!imagesSrc.web) {
        showAlert({
          title: "Error",
          text: "Please select image",
          icon: "error",
        });
        return;
      }
    } else {
      if (!imagesSrc.iPad && !imagesSrc.mobile) {
        showAlert({
          title: "Error",
          text: "Please select image",
          icon: "error",
        });
        return;
      }
    }

    postSliderData();
  };

  return (
    <>
      <Dialog open={addSlider?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[800px] w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6 gap-0"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              Add Image
            </DialogTitle>
          </DialogHeader>

          <label
            className="block  text-[18px] text-[#2b335e] font-muli mb-2 text-center"
            style={{ fontWeight: 400 }}
          >
            Select Image Type
          </label>
          <select
            placeholder="Social Media Account"
            className="border-1 border-[#cacfe7] rounded p-2 w-full text-[#2b335e] focus:border-[#6967CE] !focus-visible:border-[#6967CE] max-w-[250px] m-auto"
            value={imageType}
            onChange={(e) => handleChange(e.target.value)}
          >
            {imageOptions.map((val) => (
              <option value={val.value}>{val.label}</option>
            ))}
          </select>

          {imageType == "web" ? (
            <>
              <div
                className="border-2 border-dashed border-[#6967ce] rounded-none  bg-[#f4f5fa] flex items-center justify-center cursor-pointer w-full max-w-[516px] aspect-[3/2] mx-auto mt-6"
                onClick={() =>
                  !imagesSrc.web ? fileInputRefs.web.current?.click() : null
                }
              >
                {!imagesSrc.web ? (
                  <div
                    className={`text-[#464855] flex flex-col items-center justify-center`}
                  >
                    <FiUploadCloud size={70} color="#6967ce" />
                    <div className="text-[18px] font-comfortaa">Web Image</div>
                  </div>
                ) : (
                  <img src={imagesSrc.web} alt="loading" />
                )}

                {/* Hidden file input */}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRefs.web}
                  onChange={(e) => handleImageChange(e, "web", 512, 341)}
                  className="hidden"
                />
              </div>
              <p className="font-muli text-[14px] text-[#6b6f80] text-center mt-4">
                Please upload at least 512 X 341 dimensions image.
              </p>
              {imagesSrc.web && (
                <div className="flex justify-end w-full max-w-[516px] m-auto mt-4">
                  <button
                    className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                    onClick={() => handleRemoveImage("web")}
                  >
                    <RxCross2 size={16} /> Remove Image
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-start">
                {/* First Image Upload Box */}
                <div className="w-full flex flex-col items-center">
                  <div
                    className="border-2 border-dashed border-[#6967ce] bg-[#f4f5fa] flex items-center justify-center cursor-pointer w-full max-w-[311px] aspect-[3/4] mt-6"
                    onClick={() =>
                      !imagesSrc.iPad
                        ? fileInputRefs.iPad.current?.click()
                        : null
                    }
                  >
                    {!imagesSrc.iPad ? (
                      <div className="text-[#464855] flex flex-col items-center justify-center">
                        <FiUploadCloud size={70} color="#6967ce" />
                        <div className="text-[18px] font-comfortaa">
                          Ipad Image
                        </div>
                      </div>
                    ) : (
                      <img src={imagesSrc.iPad} alt="uploaded" />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRefs.iPad}
                      onChange={(e) => handleImageChange(e, "iPad", 307, 410)}
                      className="hidden"
                    />
                  </div>

                  <p className="font-muli text-[13px] text-[#6b6f80] text-center mt-4">
                    Please upload at least 307 X 410 dimensions image.
                  </p>

                  {imagesSrc.iPad && (
                    <div className="flex justify-end w-full max-w-[311px] mt-4">
                      <button
                        className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 text-sm font-semibold"
                        onClick={() => handleRemoveImage("iPad")}
                      >
                        <RxCross2 size={16} /> Remove Image
                      </button>
                    </div>
                  )}
                </div>

                {/* Second Image Upload Box */}
                <div className="w-full flex flex-col items-center">
                  <div
                    className="border-2 border-dashed border-[#6967ce] bg-[#f4f5fa] flex items-center justify-center cursor-pointer w-full max-w-[194px] aspect-[9/19] mt-6"
                    onClick={() =>
                      !imagesSrc.mobile
                        ? fileInputRefs.mobile.current?.click()
                        : null
                    }
                  >
                    {!imagesSrc.mobile ? (
                      <div className="text-[#464855] flex flex-col items-center justify-center">
                        <FiUploadCloud size={70} color="#6967ce" />
                        <div className="text-[18px] font-comfortaa">
                          Mobile Image
                        </div>
                      </div>
                    ) : (
                      <img src={imagesSrc.mobile} alt="uploaded" />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRefs.mobile}
                      onChange={(e) => handleImageChange(e, "mobile", 190, 410)}
                      className="hidden"
                    />
                  </div>

                  <p className="font-muli text-[13px] text-[#6b6f80] text-center mt-4">
                    Please upload at least 190 X 410 dimensions image.
                  </p>

                  {imagesSrc.mobile && (
                    <div className="flex justify-end w-full max-w-[194px] mt-4">
                      <button
                        className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 text-sm font-semibold"
                        onClick={() => handleRemoveImage("mobile")}
                      >
                        <RxCross2 size={16} /> Remove Image
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          <div className="flex justify-center mt-15 font-muli text-[14px] text-[#fff] font-semibold">
            <button
              className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
              onClick={handleSaveImage}
            >
              Save
              <FiCheckSquare size={18} />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={currentStatus.ratio}
      />
    </>
  );
}
