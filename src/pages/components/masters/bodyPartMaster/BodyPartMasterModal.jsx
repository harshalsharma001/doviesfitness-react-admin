import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { validationRules } from "@/utils/validationRules";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FiCheckSquare } from "react-icons/fi";
import { cleanInputSpaces } from "@/utils/constants";
import {
  addBodyPartsMasters,
  updateBodyPartMaster,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import { showAlert } from "@/utils/sweetAlert";

export default function BodyPartModal({
  bodyPartsModal,
  setBodyPartsModal,
  getBodyPartData,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (bodyPartsModal.isEdit) {
      setValue("bodyPartName", bodyPartsModal?.item?.vBodyPartName);
      setIsActive(bodyPartsModal?.item?.eStatus == "Active" ? true : false);
    }
  }, [bodyPartsModal.isEdit]);

  const handleCloseModal = () => {
    setIsActive("Active");
    setBodyPartsModal((pre) => ({ ...pre, show: false, isEdit: false }));
    reset();
  };

  const onSubmit = async (data) => {
    if (!bodyPartsModal.isEdit) {
      await handleAddBodyParts(data);
    } else {
      const id = bodyPartsModal.item?.iBodypartMasterId;
      await handleUpdateBodyPart(data, id);
    }
  };

  //Add bodypart
  const handleAddBodyParts = async (data) => {
    const formaData = new FormData();
    formaData.append("vBodyPartName", data.bodyPartName);
    formaData.append("eStatus", isActive ? "Active" : "Inactive");

    try {
      const response = await addBodyPartsMasters(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        getBodyPartData();
        handleCloseModal();
      } else {
        showAlert({
          title: "Oops!",
          text: response?.settings?.message,
          icon: "error",
        });
      }
    } catch (error) {}
  };

  //update bodypart
  const handleUpdateBodyPart = async (data, id) => {
    const formaData = new FormData();

    formaData.append("iBodypartMasterId", id);
    formaData.append("vBodyPartName", data.bodyPartName);
    formaData.append("eStatus", isActive ? "Active" : "Inactive");
    try {
      const response = await updateBodyPartMaster(formaData);
      console.log(response, "response");

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        getBodyPartData();
        handleCloseModal();
      } else {
        toastr.error("Error", response?.settings?.message);
      }
    } catch (error) {}
  };
  return (
    <div>
      <Dialog open={bodyPartsModal?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[510px] !rounded  w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6 !fixed !top-10 !left-1/2 !translate-x-[-50%] !translate-y-[10%]
       "
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              {!bodyPartsModal.isEdit
                ? "Add BodyPart Master"
                : "Edit BodyPart Master"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Body Part Master Name
              </div>
              <Input
                type="text"
                placeholder="Body Part Master Name"
                className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("bodyPartName", validationRules.bodyPartName)}
                onInput={cleanInputSpaces}
              />
              {errors.bodyPartName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.bodyPartName.message}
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

            <div className="flex justify-end mt-8 font-muli text-[14px] text-[#fff] font-semibold">
              <button
                className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer"
                type="submit"
              >
                {!bodyPartsModal.isEdit ? "Yes" : "Update"}
                <FiCheckSquare size={18} />
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
