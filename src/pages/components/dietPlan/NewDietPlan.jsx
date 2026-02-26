import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { Controller, useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import CustomSelect from "../common/CustomSelect";
import CropperModal from "../common/CropperModal";
import { showAlert } from "@/utils/sweetAlert";
import {
  addDietPlan,
  editDietPlan,
  fetchAllowUsersLists,
  getDietPlanCategory,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { FaPlus } from "react-icons/fa6";
import toastr from "toastr";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import useDebounce from "../common/debounce/useDebounce";
import { useLocation, useNavigate } from "react-router-dom";

export default function NewDietPlan() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const [selectedAccessLevel, setSelectedAccessLevel] = useState("Free");
  const [displayNewsFeed, setDisplayNewsFeed] = useState("Yes");
  const [status, setStatus] = useState("Active");

  const fileInputRef = useRef(null);
  const filePdfRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfName, setPdfName] = useState("");
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [selectedUser, setSelectedUser] = useState([]);
  const [userOptions, setUserOptions] = useState([]);
  const [input, setInput] = useState("");
  const debouncedInput = useDebounce(input, 500);
  const [showError, setShowError] = useState("");
  const [loading, setLoading] = useState(false);

  //get options data list api call
  useEffect(() => {
    getDietCategoryData();
  }, []);

  useEffect(() => {
    if (location.state) {
      const data = location.state;

      setValue("dietPlanName", data.vDietName);
      setValue("description", data.vDescription);
      setDisplayNewsFeed(data.eIsFeatured);
      setSelectedAccessLevel(data.eAccessLevel);
      setStatus(data.eStatus);

      var selectedCatIds = data.iDietPlanCategoryId.split(",");
      var selectedCatOptions = categoryOptions.filter((option) =>
        selectedCatIds.includes(option.value)
      );
      setValue("category", selectedCatOptions);

      setImageSrc(data.vImage);

      const fileName = data.vPdf.split("diet_pdf/")[1];
      setPdfFile(data.vPdf);
      setPdfName(fileName);
    } else {
      setImageSrc(null);
      setValue("dietPlanName", "");
      setValue("category", []);
      setPdfFile(null);
      setValue("description", "");
      setSelectedAccessLevel("Free");
      setDisplayNewsFeed("Yes");
      setStatus("Active");
      setSelectedUser([]);
    }
  }, [location.state, categoryOptions]);

  useEffect(() => {
    if (location.state) {
      let params = {};
      fetchOptions(params, "edit");
    }
  }, []);

  //get exercise category
  const getDietCategoryData = async () => {
    let params = { limit: "", offset: "" };

    try {
      const response = await getDietPlanCategory(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.categoryList;

        const categoryList = responseData.map((item) => ({
          label: item.vName,
          value: item.iDietPlanCategoryId,
        }));

        setCategoryOptions(categoryList);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (!debouncedInput) {
      setUserOptions([]);
      return;
    }
    setLoading(true);
    let params = { search: debouncedInput };
    // let params = { search: debouncedInput, limit: "", offset: "" };

    fetchOptions(params);
  }, [debouncedInput]);

  const fetchOptions = async (params, type = "") => {
    try {
      const response = await fetchAllowUsersLists(params, true);
      const responseData = response?.settings?.data?.users;
      const formatted = responseData.map((item) => ({
        label: item.text,
        value: item.id,
      }));

      if (type == "edit") {
        var selectedUsers = location.state.vallowedUsers.split(",");
        var selectedUserOptions = formatted.filter((option) =>
          selectedUsers.includes(option.value)
        );
        setSelectedUser(selectedUserOptions);
        setUserOptions([]);
      } else {
        setUserOptions(formatted);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleAccessLevelChange = (e) => {
    setSelectedAccessLevel(e.target.value);
  };

  const handleDisplayNewsFeed = (e) => {
    setDisplayNewsFeed(e.target.value);
  };

  const handleStatus = (e) => {
    setStatus(e.target.value);
  };

  const onError = (errors) => {
    if (!imageSrc) {
      showAlert({
        title: "error",
        text: "Please Select Image",
        icon: "error",
      });
    }
    if (!pdfFile) {
      setShowError("Please select pdf file");
    }
  };

  const handleImageChange = (event) => {
    const fileInput = event.target;
    const file = fileInput.files[0];

    if (file) {
      const fileUrl = URL.createObjectURL(file);

      // Run only in the browser
      if (typeof window !== "undefined") {
        const img = document.createElement("img");
        img.src = fileUrl;

        img.onload = () => {
          const { width, height } = img;

          // Validate image dimensions
          if (width < 768 || height < 1024) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 768 X 1024 dimensions image.",
              icon: "error",
            });

            setShowCropper({
              show: false,
              imageSrc: "",
            });
            fileInput.value = "";
            return;
          }

          // Set the image for cropping or further processing
          setShowCropper({
            show: true,
            imageSrc: fileUrl,
          });

          // Reset file input value to allow reselecting the same file
          fileInput.value = "";
        };

        img.onerror = () => {
          fileInput.value = "";
        };
      }
    } else {
      fileInput.value = "";
    }
  };

  const handleCropDone = async (file, url) => {
    setImageSrc(url);
    setImageFile(file);
    setShowCropper(() => ({
      show: false,
      imageSrc: "",
    }));
  };

  const handleRemoveImage = () => {
    setImageSrc(null);
  };

  const handlePdfChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.type !== "application/pdf") {
        setShowError("Only PDF files are allowed.");
        setPdfFile(null);
        return;
      }

      const maxSizeMB = 10;
      const maxSizeBytes = maxSizeMB * 1024 * 1024;

      if (file.size > maxSizeBytes) {
        toastr.error("Pdf size should be less than 10MB");
        setPdfFile(null);
        return;
      }

      setPdfFile(file);
      setPdfName(file?.name);
      setShowError("");
    }
  };

  const handleRemovePDF = () => {
    setPdfFile(null);
    setPdfName("");
    filePdfRef.current.value = "";
  };

  const onSubmit = async (data) => {
    if (!imageSrc) {
      showAlert({
        title: "error",
        text: "Please Select Image",
        icon: "error",
      });
      return;
    }

    if (showError || !pdfFile) {
      setShowError("Please select pdf file");
      return;
    }

    const { dietPlanName, category, description } = data;

    const formData = new FormData();

    location.state && formData.append("id", location.state.iDietPlanId);

    formData.append("image", imageFile);
    formData.append("name", dietPlanName);
    formData.append("categoryId", category.map((item) => item.value).join(","));
    formData.append("pdf", pdfFile);
    formData.append("description", description);
    formData.append("accessLevel", selectedAccessLevel);
    formData.append("isFeatured", displayNewsFeed);
    formData.append("status", status);
    formData.append(
      "allowedUsers",
      selectedUser.map((item) => item.value).join(",")
    );

    try {
      const response = location.state
        ? await editDietPlan(formData)
        : await addDietPlan(formData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        navigate(ROUTES.DIET_PLANS);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const noOptionsMessage = () => {
    if (loading) {
      return "Searching...";
    }
    if (!input) {
      return "Please enter 1 or more characters";
    }
    return "No results found";
  };

  const handleCancelClick = () => {
    navigate(ROUTES.DIET_PLANS);
  };

  return (
    <div className="mx-auto">
      <div
        className="h-[120px] items-center p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-white font-comfortaa text-[18px] sm:text-[24px]"
          style={{ fontWeight: "700" }}
        >
          {location.state ? "Edit" : "Add"} Diet Plan
        </div>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        onKeyDown={handleKeyDown}
      >
        <div className="grid grid-cols-12 gap-y-4">
          <div className="flex flex-col col-span-12 lg:col-span-8 relativ ">
            <div
              className="bg-[#FFFFFF] rounded  p-6 -mt-8 mx-8  flex-col flex-1 "
              style={{
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="flex justify-center items-center ">
                <div
                  className="aspect-[3/4] w-full max-w-[400px] border-2 border-dashed bg-[#f4f5fa] border-[#6967ce] flex flex-col items-center justify-center text-center cursor-pointer"
                  style={{ minHeight: "400px" }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {!imageSrc ? (
                    <div>
                      <FiUploadCloud size={65} color="#6967ce" />
                    </div>
                  ) : (
                    <img src={imageSrc} alt="loading" />
                  )}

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

              {imageSrc ? (
                <div className="flex justify-end mt-3 max-w-[400px] m-auto">
                  <button
                    className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-end"
                    onClick={handleRemoveImage}
                  >
                    <RxCross2 size={16} /> Remove Image
                  </button>
                </div>
              ) : (
                <div
                  className="text-[#6B6F80] font-muli flex items-center justify-center mt-2"
                  style={{ fontSize: "12px", fontWeight: 400 }}
                >
                  Please upload at least 768 X 1024 dimensions image.
                </div>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="lg:w-[256px] lg:fixed mx-8 lg:mx-0">
              <div
                className="border-l p-6 lg:mr-8 bg-[#FFFFFF]  mt-6 rounded flex flex-col items-center lg:-mt-8"
                style={{
                  minHeight: "150px",
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <Button
                  type="submit"
                  className={` !px-5 !py-5.5 !w-25 gap-2
                              text-white text-[14px] font-semibold bg-[#5ED84F]
                            focus:shadow-none hover:bg-[#5ED84F] font-muli rounded`}
                >
                  {location.state ? "Update" : "Save"}
                  <LiaCheckSolid color="white" />
                </Button>

                <Button
                  type="button"
                  className={` !px-5 !py-5.5 !w-25 ml-1 gap-2 mt-2.5
                              text-white text-[14px] font-semibold bg-[#FA626B]
                             focus:shadow-none hover:bg-[#FA626B] font-muli rounded`}
                  onClick={handleCancelClick}
                >
                  Cancel
                  <RxCross2 color="white" />
                </Button>
              </div>
            </div>
          </div>

          <div
            className="rounded bg-[#FFFFFF] flex flex-col col-span-12 lg:col-span-8 relativse  p-6 mx-8 "
            style={{
              boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className="flex flex-col  relativse lg:w-[85%] w-full mb-4">
              <div className="">
                <div
                  className="text-[#2b335e] font-muli mt-8"
                  style={{ fontSize: "18.2px", fontWeight: "400" }}
                >
                  Diet Plan Name<span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  type="text"
                  placeholder="Diet Plan Name"
                  className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                  {...register("dietPlanName", validationRules.dietPlanName)}
                  onInput={cleanInputSpaces}
                />
                {errors.dietPlanName && (
                  <p className="text-[#FF0000] text-sm mt-1">
                    {errors.dietPlanName.message}
                  </p>
                )}

                <div className="mt-4 " />
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: "Please select category" }}
                  render={({ field }) => (
                    <CustomSelect
                      label="Category"
                      placeholder="Select category"
                      isMulti
                      isAstrick
                      options={categoryOptions}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
                {errors.category && (
                  <p className="text-[#FF0000] text-sm mt-1">
                    {errors.category.message}
                  </p>
                )}
                <div className="mt-4">
                  <div>
                    <label
                      className="block  text-[18px] text-[#2b335e] font-muli mb-2"
                      style={{ fontWeight: 400 }}
                    >
                      Upload PDF
                      <span className="text-[#fa626b] ml-1.5">*</span>
                    </label>
                  </div>
                  <div
                    className="w-full h-[105px] border-2 border-dashed bg-[#f5f5f5] border-[#6967ce] flex flex-col items-center justify-center text-center cursor-pointer"
                    onClick={() => filePdfRef.current?.click()}
                  >
                    <div className="text-[#6967ce] flex items-center gap-1 text-[20px]">
                      <FaPlus color="#6967ce" />
                      Upload PDF
                    </div>

                    {/* Hidden file input */}
                    <input
                      type="file"
                      accept="application/pdf"
                      ref={filePdfRef}
                      onChange={handlePdfChange}
                      style={{ display: "none" }}
                    />
                  </div>

                  {showError && (
                    <p className="text-[#FF0000] text-sm mt-1">{showError}</p>
                  )}

                  <Input
                    type="text"
                    disabled
                    placeholder={pdfName ? pdfName : "Please select pdf file."}
                    className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[black] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none bg-[#eceff1]"
                  />

                  {pdfFile && (
                    <div className="flex justify-start mt-3">
                      <button
                        className="bg-[#fa626b] text-white px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer text-sm font-semibold justify-start"
                        onClick={handleRemovePDF}
                      >
                        <RxCross2 size={16} /> Remove PDF
                      </button>
                    </div>
                  )}
                </div>
                <div className="  mt-4 " />
                <div>
                  <div
                    className="text-[#2b335e] font-muli "
                    style={{ fontSize: "18.2px", fontWeight: "400" }}
                  >
                    Description
                  </div>

                  <textarea
                    id="Overview"
                    placeholder="Description"
                    className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
              text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
              min-h-[60px]"
                    rows="4"
                    onInput={cleanInputSpaces}
                    {...register("description")}
                  />
                </div>

                <div className="mt-4 " />
                <div>
                  <div
                    className="text-[#2b335e] font-muli"
                    style={{ fontSize: "18px", fontWeight: "400" }}
                  >
                    Access Level<span className="text-[#FA626B] ml-1.5">*</span>
                  </div>
                  <div className="flex gap-2 flex-wrap mt-2">
                    {["Free", "Subscribers", "Paid"].map((accessLevel) => (
                      <label
                        key={accessLevel}
                        className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                      >
                        <input
                          type="radio"
                          value={accessLevel}
                          checked={selectedAccessLevel === accessLevel}
                          onChange={handleAccessLevelChange}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>{accessLevel}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mt-4 " />
                <div>
                  <div
                    className="text-[#2b335e] font-muli"
                    style={{ fontSize: "18px", fontWeight: "400" }}
                  >
                    Display in Newsfeed
                  </div>
                  <div className="flex gap-2 flex-wrap mt-2">
                    {["Yes", "No"].map((DisplayFeed) => (
                      <label
                        key={DisplayFeed}
                        className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
         font-muli"
                      >
                        <input
                          type="radio"
                          value={DisplayFeed}
                          checked={displayNewsFeed === DisplayFeed}
                          onChange={handleDisplayNewsFeed}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>{DisplayFeed}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-4 " />
                <div>
                  <div
                    className="text-[#2b335e] font-muli"
                    style={{ fontSize: "18px", fontWeight: "400" }}
                  >
                    Status
                  </div>
                  <div className="flex gap-2 flex-wrap mt-2">
                    {["Active", "Inactive"].map((Status) => (
                      <label
                        key={Status}
                        className="flex items-center space-x-2 cursor-pointer  text-[#2b335e] text-[14px] font-normal
                    font-muli"
                      >
                        <input
                          type="radio"
                          value={Status}
                          checked={status === Status}
                          onChange={handleStatus}
                          className="accent-[#007bff] w-3.5 h-3.5"
                        />
                        <span>{Status}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-4" />

                <CustomSelect
                  label="Allowed Users"
                  placeholder="Search for users"
                  isMulti
                  options={userOptions}
                  value={selectedUser}
                  onInputChange={(val) => setInput(val)}
                  onChange={(selected) => setSelectedUser(selected)}
                  menuPlacement="top"
                  noOptionsMessage={noOptionsMessage}
                />
              </div>
            </div>
          </div>
        </div>
      </form>

      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={3 / 4}
      />
    </div>
  );
}
