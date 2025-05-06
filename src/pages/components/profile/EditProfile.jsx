import React, { useEffect, useRef, useState } from "react";
import doviesFly from "../../../assets/doviesFly.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FiCamera } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IoMdCheckmark } from "react-icons/io";
import Password from "./Password";
import { useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";

export default function EditProfile() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {
    // setValue("fullName", "Doviesfitness");
    // setValue("loginName", "dovies");
    // setValue("email", "doviesfitness@gmail.com");
    setValue("paypalId", "payment.doviesworkout@gmail.com");
  }, []);

  const onSubmit = (data) => {
    console.log("Form data:", data);
  };

  const onSubmitPayment = (data) => {
    console.log("Form data:", data);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target.result); // Set base64 preview
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div
        className="h-[120px] flex justify-start sm:justify-end gap-4 items-center top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      ></div>
      <div className="-mt-20 mx-8 my-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-white p-5 rounded shadow w-full flex flex-col justify-center items-center gap-1 font-normal">
              <Avatar className="h-auto w-[142px]">
                <AvatarImage src={doviesFly} alt="doviesFly" />
                <AvatarFallback>Loading</AvatarFallback>
              </Avatar>
              <div className="text-[24.3px] text-[#464855] font-comfortaa mt-1">
                Doviesfitness
              </div>
              <div className="text-[14px] text-[#607d8b] font-muli">
                doviesfitness@gmail.com
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-white p-5 rounded shadow w-full pb-8">
              <Tabs defaultValue="profile">
                <TabsList className="flex flex-wrap gap-1 bg-white p-0 mb h-auto">
                  <TabsTrigger
                    value="profile"
                    className="px-4 py-3 rounded bg-white text-[#6967ce] transition-all 
    data-[state=active]:bg-[#6967ce] data-[state=active]:text-white cursor-pointer text-[14px]"
                  >
                    Edit Profile
                  </TabsTrigger>
                  <TabsTrigger
                    value="password"
                    className="px-4 py-3 rounded bg-white text-[#6967ce] transition-all 
    data-[state=active]:bg-[#6967ce] data-[state=active]:text-white cursor-pointer text-[14px]"
                  >
                    Change Password
                  </TabsTrigger>
                  <TabsTrigger
                    value="payment"
                    className="px-4 py-3 rounded bg-white text-[#6967ce] transition-all 
    data-[state=active]:bg-[#6967ce] data-[state=active]:text-white cursor-pointer text-[14px]"
                  >
                    Payment Settings
                  </TabsTrigger>
                </TabsList>

                <TabsContent
                  value="profile"
                  className="flex flex-col gap-2 p-3"
                >
                  <div className="flex justify-center items-center">
                    <div className="relative w-[150px] h-[150px]">
                      <Avatar className="w-full h-full">
                        <AvatarImage
                          src={imageSrc || doviesFly}
                          alt="doviesFly"
                          className="object-cover"
                        />
                        <AvatarFallback>Loading</AvatarFallback>
                      </Avatar>
                      <div
                        className="absolute bottom-1 right-1 bg-black p-2.5 rounded-full cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <FiCamera color="white" size={18} />
                      </div>

                      {/* Hidden file input */}
                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        style={{ display: "none" }}
                      />
                    </div>
                  </div>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-4">
                      <div>
                        <Label className="text-[#6b6f80]">
                          Admin Full Name
                        </Label>
                        <Input
                          type="text"
                          placeholder="Admin Full Name"
                          className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                          {...register("fullName", validationRules.fullName)}
                          onInput={cleanInputSpaces}
                        />
                        {errors.fullName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label className="text-[#6b6f80]">
                          Admin Login Name
                        </Label>
                        <Input
                          type="text"
                          placeholder="Admin Login Name"
                          {...register("loginName", validationRules.loginName)}
                          onInput={cleanInputSpaces}
                          className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                        />
                        {errors.loginName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.loginName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label className="text-[#6b6f80]">Email Id</Label>
                        <Input
                          type="email"
                          placeholder="Email Id"
                          {...register("email", validationRules.email)}
                          onInput={cleanInputSpaces}
                          className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer w-min text-sm font-semibold"
                      >
                        Update <IoMdCheckmark size={22} />
                      </button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent
                  value="password"
                  className="flex flex-col gap-2 p-3"
                >
                  {/* <Password /> */}
                </TabsContent>

                <TabsContent value="payment">
                  {/* <form
                    onSubmit={handleSubmit(onSubmitPayment)}
                    className="flex flex-col gap-2 p-3"
                  >
                    <Label className="text-[#6b6f80]">Enter Paypal Id</Label>
                    <Input
                      id="username"
                      type="text"
                      {...register("paypalId", validationRules.paypalId)}
                      onInput={cleanInputSpaces}
                      placeholder="Enter Paypal Id"
                      className="py-5 border-[#babfc7] mt-2 pl-5 rounded
            text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                    />
                    {errors.paypalId && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.paypalId.message}
                      </p>
                    )}
                    <button className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer w-min text-sm font-semibold">
                      Submit <IoMdCheckmark size={22} />
                    </button>
                  </form> */}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
