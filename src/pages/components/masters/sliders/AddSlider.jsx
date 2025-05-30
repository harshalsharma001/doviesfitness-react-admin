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

export default function AddSlider({ addSlider, setAddSlider }) {
  const [imageType, setImageType] = useState("web");
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  const handleCloseModal = () => {
    setAddSlider({ show: false });
    setImageSrc(null);
  };

  const imageOptions = [
    { value: "web", label: "Web Image" },
    { value: "app", label: "App Image" },
  ];

  const handleChange = (val) => {
    setImageType(val);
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
          if (width < 512 || height < 341) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 512 X 341 dimensions image.",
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

  const handleSaveImage = () => {
    if (!imageSrc) {
      showAlert({
        title: "Error",
        text: "Please select image",
        icon: "error",
      });
      return;
    }
    alert("api call.");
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

          <div
            className="border-2 border-dashed border-[#6967ce] rounded-none  bg-[#f4f5fa] flex items-center justify-center cursor-pointer w-full max-w-[516px] aspect-[3/2] mx-auto mt-6"
            onClick={() => (!imageSrc ? fileInputRef.current?.click() : null)}
          >
            {!imageSrc ? (
              <div
                className={`text-[#464855] flex flex-col items-center justify-center`}
              >
                <FiUploadCloud size={70} color="#6967ce" />
                <div className="text-[18px]">Web Image</div>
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
          <p className="font-muli text-[14px] text-[#6b6f80] text-center mt-4">
            Please upload at least 512 X 341 dimensions image.
          </p>
          {imageSrc && (
            <div className="flex justify-end w-full max-w-[516px] m-auto mt-4">
              <button
                className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                onClick={handleRemoveImage}
              >
                <RxCross2 size={16} /> Remove Image
              </button>
            </div>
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
        aspectRatio={3 / 2}
      />
    </>
  );
}
