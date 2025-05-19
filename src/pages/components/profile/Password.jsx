import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cleanInputSpaces } from "@/utils/constants";
import { validationRules } from "@/utils/validationRules";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { IoMdCheckmark } from "react-icons/io";

export default function Password() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    // setValue("oldPassword", "123456789");
  }, []);

  const onSubmit = (data) => {
    console.log("Form data:", data);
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
