import React, { useCallback, useEffect, useRef, useState } from "react";
import "cropperjs/dist/cropper.css";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Cropper } from "react-cropper";
import { FaArrowLeft } from "react-icons/fa";

export default function CropperModal({
  showCropper,
  setShowCropper,
  aspectRatio,
  handleCropDone,
}) {
  const cropperRef = useRef(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [minCropBoxWidth, setMinCropBoxWidth] = useState(200);
  const [minCropBoxHeight, setMinCropBoxHeight] = useState(200);

  useEffect(() => {
    if (aspectRatio === 1) {
      setMinCropBoxWidth(200);
      setMinCropBoxHeight(200);
    } else {
      setMinCropBoxWidth(210);
      setMinCropBoxHeight(280);
    }
  }, [aspectRatio]);

  const handleCloseModal = () => {
    setShowCropper({ show: false });
  };

  const moveImage = (x, y) => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      cropper.move(x, y);
    }
  };

  // Live update on every change
  const handleCrop = useCallback(() => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const originalCanvas = cropper.getCroppedCanvas({
        width: 300,
        height: 300,
      });
      if (originalCanvas) {
        const canvas = document.createElement("canvas");
        canvas.width = originalCanvas.width;
        canvas.height = originalCanvas.height;

        const ctx = canvas.getContext("2d");

        // Fill custom background
        ctx.fillStyle = "#f7f7f7"; // Change this to any background color
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(originalCanvas, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              setCroppedImage(url);
            }
          },
          "image/jpeg",
          0.9
        );
      }
    }
  }, []);

  const getCroppedImage = () => {
    const cropper = cropperRef.current.cropper;

    // Get the original image dimensions
    const originalWidth = cropper.getImageData().naturalWidth;
    const originalHeight = cropper.getImageData().naturalHeight;

    // Get cropped canvas with original dimensions if not cropped
    const croppedCanvas = cropper.getCroppedCanvas({
      width: originalWidth,
      height: originalHeight,
    });

    croppedCanvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "cropped-image.png", {
          type: "image/png",
        });
        const url = URL.createObjectURL(blob);

        // Set the file in state
        handleCropDone(file, url);
      }
    }, "image/png");
  };

  return (
    <div>
      <Dialog open={showCropper?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[800px] w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              Crop Image
            </DialogTitle>
          </DialogHeader>
          {showCropper.imageSrc && (
            <div className="relative w-full min-h-[497px5]">
              <div className="grid grid-cols-12 gap-x-6 gap-y-4">
                <div className="md:col-span-9 col-span-12">
                  <Cropper
                    src={showCropper.imageSrc}
                    ref={cropperRef}
                    style={{
                      width: "100%",
                      maxHeight: "497px",
                      aspectRatio: "1/1",
                    }}
                    aspectRatio={aspectRatio}
                    zoomOnWheel={true}
                    minCropBoxWidth={minCropBoxWidth}
                    minCropBoxHeight={minCropBoxHeight}
                    crop={handleCrop} // only update preview
                  />
                </div>
                <div className="col-span-3">
                  {croppedImage && (
                    <div className="min-h-[126px] w-[126px]">
                      <img
                        src={croppedImage}
                        alt="Cropped Preview"
                        style={{ maxWidth: "100%" }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="grid grid-cols-12">
            <div className="md:col-span-9 col-span-12">
              <div className="flex justify-between items-center flex-wrap gap-y-2">
                <div className="cursor-pointer h-min flex">
                  <div
                    className="bg-[#6967ce] p-2.5 hover:bg-[#7473d2] rounded-bl-sm rounded-tl-sm"
                    onClick={() => moveImage(-10, 0)}
                  >
                    <FaArrowLeft color="white" />
                  </div>
                  <div
                    className="bg-[#6967ce] p-2.5 hover:bg-[#7473d2]"
                    onClick={() => moveImage(10, 0)}
                  >
                    <FaArrowLeft color="white" className="rotate-180" />
                  </div>
                  <div
                    className="bg-[#6967ce] p-2.5 hover:bg-[#7473d2]"
                    onClick={() => moveImage(0, -10)}
                  >
                    <FaArrowLeft color="white" className="rotate-90" />
                  </div>
                  <div
                    className="bg-[#6967ce] p-2.5 hover:bg-[#7473d2] rounded-br-sm rounded-tr-sm"
                    onClick={() => moveImage(0, 10)}
                  >
                    <FaArrowLeft color="white" className="rotate-[270deg]" />
                  </div>
                </div>
                <div>
                  <button
                    className="bg-[#5ed84f] p-2 rounded-sm text-white font-semibold text-[14px]"
                    onClick={() => getCroppedImage()}
                  >
                    Get Cropped Image
                  </button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
