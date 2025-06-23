import React, { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import newImage from "../../../assets/userNewImage.jpeg";
import { FiCamera } from "react-icons/fi";
import { useForm } from "react-hook-form";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import { validationRules } from "@/utils/validationRules";
import { cleanInputSpaces } from "@/utils/constants";
import { IoMdCheckmark } from "react-icons/io";
import CustomSelect from "../common/CustomSelect";
import { addUser } from "@/services/APIClient";
import toastr from "toastr";
import { SETTINGS } from "@/utils/statusCodes";

export default function AddUser() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm();

  const [imageSrc, setImageSrc] = useState(null);
  const [imageBinary, setImageBinary] = useState(null);
  const [gender, setGender] = useState("Male");
  const [role, setRole] = useState("User");
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState([
    { value: "AF", label: "🇦🇫 Afghanistan" },
  ]);
  const [selectedSub, setSelectedSub] = useState([]);
  const [weight, setWeight] = useState({
    unit: "LBS",
    value: "LBS",
  });
  const [height, setHeight] = useState({
    unit: "FT",
    ft: "FT",
    inch: "IN",
    cm: "CM",
  });

  const fileInputRef = useRef(null);

  const subscriptionOptions = [
    { label: "1 MONTH", value: "1 MONTH" },
    { label: "3 MONTHS", value: "3 MONTHS" },
    { label: "1 YEAR", value: "1 YEAR" },
  ];

  const kgOptions = [
    { label: "KG", value: "KG" }, // Default placeholder
    ...Array.from({ length: 215 }, (_, i) => {
      const value = (i + 13).toString(); // 13 to 227
      return { label: value, value };
    }),
  ];

  const lbsOptions = [
    { label: "LBS", value: "LBS" }, // Default placeholder
    ...Array.from({ length: 471 }, (_, i) => {
      const value = (i + 30).toString(); // 30 to 500
      return { label: value, value };
    }),
  ];

  const cmOptions = [
    { label: "CM", value: "CM" }, // Default placeholder
    ...Array.from({ length: 152 }, (_, i) => {
      const value = (i + 91).toString(); // 91 to 242
      return { label: value, value };
    }),
  ];

  const weightOptions = {
    KG: kgOptions,
    LBS: lbsOptions,
  };

  const heightOptions = {
    FT: {
      ft: [
        { label: "FT", value: "FT" },
        { label: "03", value: "3" },
        { label: "04", value: "4" },
        { label: "05", value: "5" },
        { label: "06", value: "6" },
        { label: "07", value: "7" },
      ],
      inch: [
        { label: "IN", value: "IN" },
        { label: "02", value: "2" },
        { label: "03", value: "3" },
        { label: "04", value: "4" },
        { label: "05", value: "5" },
        { label: "06", value: "6" },
        { label: "07", value: "7" },
        { label: "08", value: "8" },
        { label: "09", value: "9" },
        { label: "10", value: "10" },
        { label: "11", value: "11" },
      ],
    },
    CM: cmOptions,
  };

  useEffect(() => {
    fetch(
      "https://valid.layercode.workers.dev/list/countries?format=select&flags=true&value=code"
    )
      .then((response) => response.json())
      .then((data) => {
        setCountries(data.countries);
      });
  }, []);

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

  const onSubmit = async (data) => {
    console.log(data, "data");
    const {
      userName,
      fullName,
      password,
      confirmPassword,
      email,
      dob,
      startDate,
    } = data;
    const formData = new FormData();

    formData.append("vName", fullName);
    formData.append("vUserName", userName);
    formData.append("vEmail", email);
    formData.append("vPassword", password);
    formData.append(
      "subscription",
      selectedSub.length !== 0 ? selectedSub[0].value : ""
    );
    formData.append("startDate", startDate ? startDate : "");
    formData.append("vProfileImage", imageBinary);
    formData.append("vDob", dob);
    formData.append("eIsAdmin", role == "Admin" ? "Yes" : "No");
    formData.append("vCountryId", "");
    formData.append("eGender", gender);
    formData.append("vHeight", "");
    formData.append("vWeight", "");

    try {
      const response = await addUser(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        setImageBinary(null);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleGender = (e) => {
    setGender(e.target.value);
  };

  const handleRole = (e) => {
    setRole(e.target.value);
  };

  const handleUnitChange = (selectedOption) => {
    setWeight({
      unit: selectedOption.value,
      value: selectedOption.value, // reset value on unit change
    });
  };

  const handleValueChange = (selectedOption) => {
    setWeight((prev) => ({
      ...prev,
      value: selectedOption.value,
    }));
  };

  const handleHeightUnitChange = (selected) => {
    setHeight({
      unit: selected.value,
      ft: selected.value,
      inch: selected.value == "FT" ? "IN" : "",
      cm: selected.value,
    });
  };

  const handleFtChange = (selected) => {
    setHeight((prev) => ({ ...prev, ft: selected.value }));
  };

  const handleInchChange = (selected) => {
    setHeight((prev) => ({ ...prev, inch: selected.value }));
  };

  const handleCmChange = (selected) => {
    setHeight((prev) => ({ ...prev, cm: selected.value }));
  };

  return (
    <div>
      <div
        className="h-auto top-0 w-full z-0 px-8 py-2 pb-14"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex flex-wrap justify-between items-center gap-4 mt-4">
          <div className="text-white font-comfortaa font-bold text-[21.14px]">
            Users Registration
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 -mt-8 px-6">
        <div className="col-span-8 col-start-3 bg-white flex flex-col gap-2 p-3 justify-center rounded shadow">
          <div className="flex justify-center items-center mt-3">
            <div className="relative w-[150px] h-[150px]">
              <Avatar className="w-full h-full">
                <AvatarImage
                  src={imageSrc || newImage}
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
            <div className="flex flex-col gap-4 px-3">
              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  User Name <span className="text-[#FA626B]">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="User Name"
                  className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                  {...register("userName", validationRules.userName)}
                  onInput={cleanInputSpaces}
                />
                {errors.userName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.userName.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  Full Name <span className="text-[#FA626B]">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="Full Name"
                  {...register("fullName", validationRules.fullName)}
                  onInput={cleanInputSpaces}
                  className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  Email <span className="text-[#FA626B]">*</span>
                </Label>
                <Input
                  type="email"
                  placeholder="Email Id"
                  {...register("email", validationRules.email)}
                  onInput={cleanInputSpaces}
                  className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  Date of birth <span className="text-[#FA626B]">*</span>
                </Label>
                <input
                  type="date"
                  placeholder="Email Id"
                  {...register("dob")}
                  // max="9999-12-31"
                  max={new Date().toISOString().split("T")[0]}
                  onInput={cleanInputSpaces}
                  className="w-full py-2 border-[#babfc7] mt-2 pl-5 pr-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                />
              </div>

              <div>
                <CustomSelect
                  label={"Country"}
                  placeholder={"Select Country"}
                  isAstrick
                  options={countries}
                  value={selectedCountry}
                  onChange={(selectedOptions) => {
                    const value = Array.isArray(selectedOptions)
                      ? selectedOptions.slice(0, 1)
                      : [selectedOptions];

                    setSelectedCountry(value);
                  }}
                />
              </div>

              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  Password <span className="text-[#FA626B]">*</span>
                </Label>
                <Input
                  type="password"
                  placeholder="Password"
                  {...register("password", validationRules.password)}
                  onInput={cleanInputSpaces}
                  className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-[#2b335e] text-[18px]">
                  Confirm Password <span className="text-[#FA626B]">*</span>
                </Label>
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  {...register("confirmPassword", {
                    ...validationRules.confirmPassword,
                    validate: (value) =>
                      value === getValues("password") ||
                      "Password does not match the confirm password.",
                  })}
                  onInput={cleanInputSpaces}
                  className="py-5 border-[#babfc7] mt-2 pl-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div>
                <div
                  className="text-[#2b335e] font-muli mt-4"
                  style={{ fontSize: "14px", fontWeight: "400" }}
                >
                  Gender
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["Male", "Female"].map((val) => (
                    <label
                      key={val}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                    >
                      <input
                        type="radio"
                        value={val}
                        checked={gender === val}
                        onChange={handleGender}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div
                  className="text-[#2b335e] font-muli"
                  style={{ fontSize: "14px", fontWeight: "400" }}
                >
                  Role
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["User", "Admin"].map((val) => (
                    <label
                      key={val}
                      className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                    >
                      <input
                        type="radio"
                        value={val}
                        checked={role === val}
                        onChange={handleRole}
                        className="accent-[#007bff] w-3.5 h-3.5"
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-row justify-between">
                <div className="flex flex-col">
                  <div className="text-[18px] text-[#2b335e] font-muli">
                    Weight
                  </div>
                  <div className="flex">
                    <div>
                      <CustomSelect
                        options={[
                          { label: "KG", value: "KG" },
                          { label: "LBS", value: "LBS" },
                        ]}
                        value={{ label: weight.unit, value: weight.unit }}
                        onChange={handleUnitChange}
                        className="min-w-[100px]"
                      />
                    </div>
                    <div className="-ml-">
                      <CustomSelect
                        placeholder={`Select weight in ${weight.unit}`}
                        options={weightOptions[weight.unit]}
                        value={
                          weight.value
                            ? { label: weight.value, value: weight.value }
                            : null
                        }
                        onChange={handleValueChange}
                        className="min-w-[200px]"
                        maxMenuHeight={550}
                        menuPlacement="top"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="text-[18px] text-[#2b335e] font-muli">
                    Height
                  </div>
                  <div className="flex">
                    <div>
                      <CustomSelect
                        options={[
                          { label: "FT", value: "FT" },
                          { label: "CM", value: "CM" },
                        ]}
                        value={{ label: height.unit, value: height.unit }}
                        onChange={handleHeightUnitChange}
                        className="min-w-[100px]"
                      />
                    </div>

                    {height.unit === "FT" && (
                      <>
                        <div>
                          <CustomSelect
                            placeholder="FT"
                            options={heightOptions.FT.ft}
                            value={
                              height.ft
                                ? { label: height.ft, value: height.ft }
                                : null
                            }
                            onChange={handleFtChange}
                            className="min-w-[100px]"
                            menuPlacement="top"
                            maxMenuHeight={300}
                          />
                        </div>
                        <div>
                          <CustomSelect
                            placeholder="IN"
                            options={heightOptions.FT.inch}
                            value={
                              height.inch
                                ? { label: height.inch, value: height.inch }
                                : null
                            }
                            onChange={handleInchChange}
                            className="min-w-[100px]"
                            menuPlacement="top"
                            maxMenuHeight={420}
                          />
                        </div>
                      </>
                    )}

                    {height.unit === "CM" && (
                      <div>
                        <CustomSelect
                          placeholder="CM"
                          options={heightOptions.CM}
                          value={
                            height.cm
                              ? { label: height.cm, value: height.cm }
                              : null
                          }
                          onChange={handleCmChange}
                          className="min-w-[200px]"
                          menuPlacement="top"
                          maxMenuHeight={550}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <CustomSelect
                  label={"Subscription"}
                  placeholder={"Select Subscription"}
                  isMulti
                  options={selectedSub.length >= 1 ? [] : subscriptionOptions}
                  value={selectedSub}
                  onChange={(selectedOptions) => {
                    const value = Array.isArray(selectedOptions)
                      ? selectedOptions.slice(0, 1)
                      : [selectedOptions];

                    setSelectedSub(value);
                  }}
                  noOptionsMessage={() =>
                    selectedSub.length >= 1
                      ? "You can select only 1 item"
                      : "No options"
                  }
                />
              </div>

              {selectedSub.length !== 0 && (
                <div>
                  <Label className="text-[#2b335e] text-[18px]">
                    Start Date <span className="text-[#FA626B]">*</span>
                  </Label>
                  <input
                    type="date"
                    placeholder="Start Date"
                    {...register("startDate", validationRules.startDate)}
                    // max="9999-12-31"
                    min={new Date().toISOString().split("T")[0]}
                    onInput={cleanInputSpaces}
                    className="w-full py-2 border-[#babfc7] mt-2 pl-5 pr-5 rounded
              text-[#4e5154] placeholder:text-[#bdc2da] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none shadow-none"
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.startDate.message}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer w-min text-sm font-semibold"
              >
                Save <IoMdCheckmark size={22} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
