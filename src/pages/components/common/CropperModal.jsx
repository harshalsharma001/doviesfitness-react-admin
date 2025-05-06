import React, { useState } from "react";
import "react-easy-crop/react-easy-crop.css";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import Cropper from "react-easy-crop";

export default function CropperModal({
  showCropper,
  setShowCropper,
  handleCropDone,
}) {
  const [open, setOpen] = useState(true);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    console.log(croppedArea, croppedAreaPixels);
  };

  const handleCloseModal = () => {
    setShowCropper({ show: false });
  };

  return (
    <div>
      <Dialog open={showCropper?.show} onOpenChange={handleCloseModal}>
        <DialogContent className="!max-w-[800px] w-full">
          <DialogHeader>
            <DialogTitle>Crop Image</DialogTitle>
            {/* <DialogDescription> */}
            {/* This dialog opened after validation. */}

            {/* </DialogDescription> */}
          </DialogHeader>
          {showCropper.imageSrc && (
            <div className="relative w-full min-h-[497px]">
              <Cropper
                image={showCropper.imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1 / 1}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
                className="!min-h-[497px]"
              />
            </div>
          )}

          <DialogFooter>
            {/* <button variant="outline" onClick={() => setOpen(false)}>
              Close
            </button> */}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
