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
import { addTagMasters, updateTagMasters } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import { showAlert } from "@/utils/sweetAlert";

export default function TagModal({ tagModal, setTagModal, tagMasters }) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (tagModal.isEdit) {
      setValue("tagName", tagModal?.item?.vTagName);
      setIsActive(tagModal?.item?.eStatus == "Active" ? true : false);
    }
  }, [tagModal.isEdit]);

  const handleCloseModal = () => {
    setTagModal((pre) => ({ ...pre, show: false, isEdit: false }));
    reset();
    setIsActive(true);
  };

  const handleAddTag = async (data) => {
    const formaData = new FormData();
    tagModal.isEdit &&
      formaData.append("iTagMasterId", tagModal.item.iTagMasterId);
    formaData.append("vTagName", data.tagName);
    formaData.append("eStatus", isActive ? "Active" : "Inactive");

    try {
      const response = tagModal.isEdit
        ? await updateTagMasters(formaData)
        : await addTagMasters(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        tagMasters();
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

  return (
    <div>
      <Dialog open={tagModal?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[510px] w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              {!tagModal.isEdit ? "Add Tag Master" : "Edit Tag Master"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(handleAddTag)}>
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Tag Master Name
              </div>
              <Input
                type="text"
                placeholder="Tag Master Name"
                className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("tagName", validationRules.tagName)}
                onInput={cleanInputSpaces}
              />
              {errors.tagName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.tagName.message}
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
                {!tagModal.isEdit ? "Yes" : "Update"}
                <FiCheckSquare size={18} />
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
