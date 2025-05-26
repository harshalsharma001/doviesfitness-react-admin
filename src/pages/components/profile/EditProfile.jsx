import React, { useEffect, useRef, useState } from "react";
import doviesFly from "../../../assets/doviesFly.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FiCamera } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IoMdCheckmark } from "react-icons/io";
import { useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";
import Password from "./Password";
import {
  editAdminProfile,
  handleFetchAdminProfile,
  updatePaypalId,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { handlelogin } from "@/redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import toastr from "toastr";

export default function EditProfile() {
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    setValue: setProfileValue,
    getValues: getProfileValues,
    formState: { errors: profileErrors },
  } = useForm();

  const {
    register: registerPayment,
    handleSubmit: handleSubmitPayment,
    setValue: setPaymentValue,
    formState: { errors: paymentErrors },
  } = useForm();

  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageBinary, setImageBinary] = useState(null);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await handleFetchAdminProfile();
      if (response?.settings?.success == SETTINGS.ONE) {
        const { vName, vEmail, vPaypalId, vUserName, vImage } = response?.data;
        setProfileValue("fullName", vUserName);
        setProfileValue("loginName", vName);
        setProfileValue("email", vEmail);
        setPaymentValue("paypalId", vPaypalId);
        setImageSrc(vImage);
        setImageFile(vImage);
        dispatch(handlelogin({ ...userInfo, image: vImage }));
      }
    } catch (error) {}
  };

  const onSubmit = async (data) => {
    console.log("Form data:", data);

    const { fullName, loginName, email } = data;
    const formData = new FormData();

    formData.append("vName", loginName);
    formData.append("vUserName", fullName);
    formData.append("vEmail", email);
    formData.append("vImage", imageBinary);

    try {
      const response = await editAdminProfile(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setImageBinary(null);
        fetchProfileData();
      }
    } catch (error) {}
  };

  const onSubmitPayment = async (data) => {
    const { paypalId } = data;
    const formData = new FormData();

    formData.append("paypalId", paypalId);

    try {
      const response = await updatePaypalId(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        fetchProfileData();
      }
    } catch (error) {}
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageBinary(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target.result);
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
              <div className="w-[150px] h-[150px]">
                <Avatar className="h-full w-full">
                  <AvatarImage
                    src={imageFile || doviesFly}
                    alt="doviesFly"
                    className="object-cover"
                  />
                  <AvatarFallback>Loading</AvatarFallback>
                </Avatar>
              </div>
              <div className="text-[24.3px] text-[#464855] font-comfortaa mt-1">
                {getProfileValues("fullName")}
              </div>
              <div className="text-[14px] text-[#607d8b] font-muli">
                {getProfileValues("email")}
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
                  <form onSubmit={handleSubmitProfile(onSubmit)}>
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
                          {...registerProfile(
                            "fullName",
                            validationRules.fullName
                          )}
                          onInput={cleanInputSpaces}
                        />
                        {profileErrors.fullName && (
                          <p className="text-red-500 text-sm mt-1">
                            {profileErrors.fullName.message}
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
                          {...registerProfile(
                            "loginName",
                            validationRules.loginName
                          )}
                          onInput={cleanInputSpaces}
                          className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                        />
                        {profileErrors.loginName && (
                          <p className="text-red-500 text-sm mt-1">
                            {profileErrors.loginName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label className="text-[#6b6f80]">Email Id</Label>
                        <Input
                          type="email"
                          placeholder="Email Id"
                          {...registerProfile("email", validationRules.email)}
                          onInput={cleanInputSpaces}
                          className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                        />
                        {profileErrors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {profileErrors.email.message}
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
                  <Password />
                </TabsContent>

                <TabsContent value="payment">
                  <form
                    onSubmit={handleSubmitPayment(onSubmitPayment)}
                    className="flex flex-col gap-2 p-3"
                  >
                    <Label className="text-[#6b6f80]">Enter Paypal Id</Label>
                    <Input
                      id="username"
                      type="text"
                      {...registerPayment("paypalId", validationRules.paypalId)}
                      onInput={cleanInputSpaces}
                      placeholder="Enter Paypal Id"
                      className="py-5 border-[#babfc7] mt-2 pl-5 rounded
            text-[#4e5154] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                    />
                    {paymentErrors.paypalId && (
                      <p className="text-red-500 text-sm mt-1">
                        {paymentErrors.paypalId.message}
                      </p>
                    )}
                    <button className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer w-min text-sm font-semibold">
                      Submit <IoMdCheckmark size={22} />
                    </button>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
