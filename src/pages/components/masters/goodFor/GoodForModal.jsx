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
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import { showAlert } from "@/utils/sweetAlert";
import { addGoodForMasters, updateGoodForMasters } from "@/services/APIClient";

export default function GoodForModal({
  goodForModal,
  setGoodForModal,
  fetchGoodForData,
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
    if (goodForModal.isEdit) {
      setValue("goodForName", goodForModal?.item?.vDisplayName);
      setIsActive(goodForModal?.item?.eStatus == "Active" ? true : false);
    }
  }, [goodForModal.isEdit]);

  const handleCloseModal = () => {
    setGoodForModal((pre) => ({ ...pre, show: false, isEdit: false }));
    setIsActive(true);
    reset();
  };

  const handleAddGoodFor = async (data) => {
    const formaData = new FormData();

    goodForModal.isEdit &&
      formaData.append("iGoodforMasterId", goodForModal.item.iGoogforMasterId);
    formaData.append("vDisplayName", data.goodForName);
    formaData.append("eStatus", isActive ? "Active" : "Inactive");

    try {
      const response = goodForModal.isEdit
        ? await updateGoodForMasters(formaData)
        : await addGoodForMasters(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        fetchGoodForData();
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
      <Dialog open={goodForModal?.show} onOpenChange={handleCloseModal}>
        <DialogContent
          className="!max-w-[510px] w-full max-h-[95vh] overflow-y-auto px-4 sm:px-6"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="font-comfortaa font-normal text-[#464855] mb-3">
              {!goodForModal.isEdit
                ? "Add Goodfor Master"
                : "Edit Goodfor Master"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(handleAddGoodFor)}>
            <div>
              <div
                className="text-[#2b335e] font-muli"
                style={{ fontSize: "18.2px", fontWeight: "400" }}
              >
                Goodfor Master Name
              </div>
              <Input
                type="text"
                placeholder="Goodfor Master Name"
                className="py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("goodForName", validationRules.goodForName)}
                onInput={cleanInputSpaces}
              />
              {errors.goodForName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.goodForName.message}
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
                {!goodForModal.isEdit ? "Yes" : "Update"}
                <FiCheckSquare size={18} />
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
