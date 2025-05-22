import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { userLogoutClear } from "@/redux/slices/authSlice";
import { updatePassword } from "@/services/APIClient";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { SETTINGS } from "@/utils/statusCodes";
import { validationRules } from "@/utils/validationRules";
import React from "react";
import { useForm } from "react-hook-form";
import { IoMdCheckmark } from "react-icons/io";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toastr from "toastr";

export default function Password() {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    const { oldPassword, newPassword, confirmPassword } = data;
    const formData = new FormData();

    formData.append("old_password", oldPassword);
    formData.append("new_password", newPassword);
    formData.append("confirm_password", confirmPassword);

    try {
      const response = await updatePassword(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        dispatch(userLogoutClear());
        navigate(ROUTES.LOGIN);
      } else {
        reset();
      }
    } catch (error) {}
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-4">
          <div>
            <Label className="text-[#6b6f80]">Old Password</Label>
            <Input
              type="password"
              placeholder="Enter Old Password"
              {...register("oldPassword", validationRules.oldPassword)}
              onInput={cleanInputSpaces}
              className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
            />
            {errors.oldPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.oldPassword.message}
              </p>
            )}
          </div>

          <div>
            <Label className="text-[#6b6f80]">New Password</Label>
            <Input
              type="password"
              placeholder="Enter New Password"
              {...register("newPassword", validationRules.newPassword)}
              onInput={cleanInputSpaces}
              className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
            />
            {errors.newPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          <div>
            <Label className="text-[#6b6f80]">Confirm Password</Label>
            <Input
              type="password"
              placeholder="Enter Confirm Password"
              {...register("confirmPassword", {
                ...validationRules.confirmPassword,
                validate: (value) =>
                  value === getValues("newPassword") ||
                  "Confirm password does not match the new password!",
              })}
              onInput={cleanInputSpaces}
              className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer w-min text-sm font-semibold"
          >
            Submit <IoMdCheckmark size={22} />
          </button>
        </div>
      </form>
    </div>
  );
}
