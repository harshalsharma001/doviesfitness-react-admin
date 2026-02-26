import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addMediaTitle, editMediaTitle } from "@/services/APIClient";
import { showAlert } from "@/utils/sweetAlert";
import { validationRules } from "@/utils/validationRules";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiCheckSquare } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import toastr from "toastr";
import { RxCross2 } from "react-icons/rx";
import { SETTINGS } from "@/utils/statusCodes";
import { cleanInputSpaces } from "@/utils/constants";

export default function MediaModal({
  modalStatus,
  setModalStatus,
  fetchMediaTitle,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (modalStatus?.isEdit) {
      setValue("titleName", modalStatus?.item?.vStreamMediaTitle);
    }
  }, [modalStatus?.isEdit]);

  const closeModal = () => {
    setModalStatus({ show: false, isEdit: false });
    reset();
  };

  const onValid = async (data) => {
    const formaData = new FormData();
    modalStatus?.isEdit &&
      formaData.append("other_title_id", modalStatus.item.iStreamMediaTitleId);
    formaData.append("othermedia_title", data.titleName);

    try {
      const response = modalStatus?.isEdit
        ? await editMediaTitle(formaData)
        : await addMediaTitle(formaData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        fetchMediaTitle();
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

  const onError = (errors) => {};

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
            {!modalStatus.isEdit ? "Add New Other Media Title" : "Edit Title"}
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
            <div>
              <div
                className="text-[#2b335e] font-muli mt-3"
                style={{ fontSize: "14px", fontWeight: "400" }}
              >
                Title Name<span className="text-[#FA626B] ml-1.5">*</span>
              </div>
              <Input
                type="text"
                placeholder="Title Name"
                onInput={cleanInputSpaces}
                onKeyDown={handleKeyDown}
                className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                {...register("titleName", validationRules.titleName)}
              />
              {errors.titleName && (
                <p className="text-[#FF0000] text-sm mt-1">
                  {errors.titleName.message}
                </p>
              )}
            </div>

            <div className="flex justify-end mt-10 mb-1 font-semibold gap-1">
              <Button
                type="submit"
                className={`!px-5 !py-5.5  gap-2 flex justify-end
                  text-[#fff] text-[14px] font-semibold bg-[#5ED84F]
                focus:shadow-none hover:bg-[#5ED84F] font-muli  rounded `}
              >
                {!modalStatus.isEdit ? "Add" : "Update"}
                <FiCheckSquare size={18} />
              </Button>

              {!modalStatus.isEdit && (
                <Button
                  className={`!px-5 !py-5.5 ml-1 gap-2
                                text-[#fff] text-[14px] font-semibold bg-[#FA626B]
                               focus:shadow-none hover:bg-[#FA626B] font-muli   rounded`}
                  type="button"
                  onClick={closeModal}
                >
                  Cancel
                  <RxCross2 />
                </Button>
              )}
            </div>
          </>
        </form>
      </div>
    </div>
  );
}
