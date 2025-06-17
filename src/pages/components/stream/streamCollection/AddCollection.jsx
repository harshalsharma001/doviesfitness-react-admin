import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { LiaCheckSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";
import { useForm } from "react-hook-form";
import { validationRules } from "@/utils/validationRules";
import CropperModal from "../../common/CropperModal";
import { showAlert } from "@/utils/sweetAlert";
import {
  createStreamCollection,
  editStreamCollection,
  fetchAllowUsersLists,
} from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import toastr from "toastr";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { useLocation, useNavigate } from "react-router-dom";
import CustomSelect from "../../common/CustomSelect";
import useDebounce from "../../common/debounce/useDebounce";

export default function AddCollection() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showCropper, setShowCropper] = useState({
    show: false,
    imageSrc: "",
    type: "",
  });
  const [userOptions, setUserOptions] = useState([]);
  const [options, setOptions] = useState({
    showTitleApp: "Yes",
    showSubTitleApp: "Yes",
    showIn: "Grid",
    access: "Public",
  });
  const [selectedUser, setSelectedUser] = useState([]);
  const [input, setInput] = useState("");
  const debouncedInput = useDebounce(input, 500);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    if (location.state) {
      let params = {};
      fetchOptions(params, "edit");
    }
  }, []);

  const fetchOptions = async (params, type = "") => {
    try {
      const response = await fetchAllowUsersLists(params, true);
      const responseData = response?.settings?.data?.users;
      const formatted = responseData.map((item) => ({
        label: item.text,
        value: item.id,
      }));

      if (type == "edit") {
        var selectedUsers = location.state.vPrivateUsers.split(",");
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

  useEffect(() => {
    if (location.state) {
      const data = location.state;

      setValue("collectionTitle", data.vStreamCollectionTitle);
      setValue("collectionSubTitle", data.vStreamCollectionSubtitle);
      setValue("sequenceNumber", data.iSequenceNumber);
      setValue("description", data.vStreamCollectionDescription);
      setImageSrc(data.vImage);
      setOptions({
        showTitleApp: data.eTitleShowInApp,
        showSubTitleApp: data.eSubtitleShowInApp,
        showIn: data.eShowAs,
        access: data.eIsPrivate == "Yes" ? "Private" : "Public",
      });
    } else {
      setImageSrc(null);
      setValue("description", "");
    }
  }, [location.state]);

  const onError = (errors) => {
    if (!imageSrc) {
      showAlert({
        title: "error",
        text: "Please Select Image",
        icon: "error",
      });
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
          if (width < 640 || height < 640) {
            showAlert({
              title: "Oops!",
              text: "Image dimensions is not acceptable. Please upload at least 640 X 640 dimensions image.",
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

  const onSubmit = async (data) => {
    if (!imageSrc) {
      showAlert({
        title: "error",
        text: "Please Select Image",
        icon: "error",
      });
      return;
    }

    const { collectionTitle, collectionSubTitle, sequenceNumber, description } =
      data;

    const formData = new FormData();

    location.state &&
      formData.append(
        "collectionId",
        location.state.iStreamWorkoutCollectionId
      );

    formData.append("image", imageFile);
    formData.append("collectionTitle", collectionTitle);
    formData.append("collectionSubTitle", collectionSubTitle);
    formData.append("title_show_app", options.showTitleApp);
    formData.append("subtitle_show_app", options.showSubTitleApp);
    formData.append("show_as", options.showIn);
    formData.append("sequenceNumber", sequenceNumber);
    formData.append("collectionDescription", description);
    formData.append("is_private", options.access == "Public" ? "No" : "Yes");
    {
      options.access == "Private" &&
        formData.append(
          "privateUsers",
          selectedUser.map((item) => item.value).join(",")
        );
    }

    try {
      const response = location.state
        ? await editStreamCollection(formData)
        : await createStreamCollection(formData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        navigate(ROUTES.STREAM_COLLECTION);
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

  const handleCancelClick = () => {
    navigate(ROUTES.STREAM_COLLECTION);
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

  return (
    <div className="mx-auto">
      <div
        className="h-[120px] items-center p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div
          className="text-white font-comfortaa text-[18px] sm:text-[21px]"
          style={{ fontWeight: "700" }}
        >
          {location.state ? "Edit" : "Add"} Stream Collection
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
                  className="aspect-[1/1] w-full max-w-[480px] border-2 border-dashed bg-[#f4f5fa] border-[#6967ce] flex flex-col items-center justify-center text-center cursor-pointer"
                  style={{ minHeight: "480px" }}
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
                <div className="flex justify-end mt-3 max-w-[480px] m-auto">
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
                  Please upload at least 640 X 640 dimensions image.
                </div>
              )}

              <div className="flex flex-col  relativse lg:w-[85%] w-full mb-4">
                <div className="">
                  <div
                    className="text-[#2b335e] font-muli mt-8"
                    style={{ fontSize: "18.2px", fontWeight: "400" }}
                  >
                    Title<span className="text-[#FA626B] ml-1">*</span>
                  </div>
                  <Input
                    type="text"
                    placeholder="Enter Stream Collection Title Name"
                    className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                    {...register(
                      "collectionTitle",
                      validationRules.collectionTitle
                    )}
                    onInput={cleanInputSpaces}
                  />
                  {errors.collectionTitle && (
                    <p className="text-[#FF0000] text-sm mt-1">
                      {errors.collectionTitle.message}
                    </p>
                  )}

                  <div className="mt-4">
                    <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                      Show In App?
                      <span className="text-[#fa626b]"> *</span>
                    </p>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showTitleApp"}
                          value="Yes"
                          checked={options.showTitleApp === "Yes"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showTitleApp: e.target.value,
                            }))
                          }
                        />
                        Yes
                      </label>
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showTitleApp"}
                          value="No"
                          checked={options.showTitleApp === "No"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showTitleApp: e.target.value,
                            }))
                          }
                        />
                        No
                      </label>
                    </div>
                  </div>

                  <div
                    className="text-[#2b335e] font-muli mt-4"
                    style={{ fontSize: "18.2px", fontWeight: "400" }}
                  >
                    Sub Title<span className="text-[#FA626B] ml-1">*</span>
                  </div>
                  <Input
                    type="text"
                    placeholder="Enter Sub Title"
                    className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                    {...register(
                      "collectionSubTitle",
                      validationRules.collectionSubTitle
                    )}
                    onInput={cleanInputSpaces}
                  />
                  {errors.collectionSubTitle && (
                    <p className="text-[#FF0000] text-sm mt-1">
                      {errors.collectionSubTitle.message}
                    </p>
                  )}

                  <div className="mt-5">
                    <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                      Show In App?
                      <span className="text-[#fa626b]"> *</span>
                    </p>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showSubTitleApp"}
                          value="Yes"
                          checked={options.showSubTitleApp === "Yes"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showSubTitleApp: e.target.value,
                            }))
                          }
                        />
                        Yes
                      </label>
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showSubTitleApp"}
                          value="No"
                          checked={options.showSubTitleApp === "No"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showSubTitleApp: e.target.value,
                            }))
                          }
                        />
                        No
                      </label>
                    </div>
                  </div>

                  <div
                    className="text-[#2b335e] font-muli mt-4"
                    style={{ fontSize: "18.2px", fontWeight: "400" }}
                  >
                    Sequence Number
                    <span className="text-[#FA626B] ml-1">*</span>
                  </div>
                  <Input
                    type="number"
                    min={0}
                    placeholder="Sequence Number"
                    className="appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                    {...register(
                      "sequenceNumber",
                      validationRules.sequenceNumber
                    )}
                    onInput={cleanInputSpaces}
                  />
                  {errors.sequenceNumber && (
                    <p className="text-[#FF0000] text-sm mt-1">
                      {errors.sequenceNumber.message}
                    </p>
                  )}

                  <div className="mt-4">
                    <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                      Show In
                      <span className="text-[#fa626b]"> *</span>
                    </p>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showIn"}
                          value="Grid"
                          checked={options.showIn === "Grid"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showIn: e.target.value,
                            }))
                          }
                        />
                        Grid
                      </label>
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"showIn"}
                          value="Square"
                          checked={options.showIn === "Square"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              showIn: e.target.value,
                            }))
                          }
                        />
                        Square
                      </label>
                    </div>
                  </div>

                  <div className="mt-4" />
                  <div>
                    <div
                      className="text-[#2b335e] font-muli"
                      style={{ fontSize: "18.2px", fontWeight: "400" }}
                    >
                      Description
                    </div>

                    <textarea
                      id="Overview"
                      placeholder="Enter Description"
                      className="pl-5 py-2 w-full border-[#cacfe7] mt-2 rounded text-sm
              text-[#3b4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px] border-solid focus:border-[#6967CE] focus-visible:outline-none
              min-h-[60px]"
                      rows="2"
                      onInput={cleanInputSpaces}
                      {...register("description")}
                    />
                  </div>

                  <div className="mt-4">
                    <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                      Visible Access?
                    </p>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"access"}
                          value="Private"
                          checked={options.access === "Private"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              access: e.target.value,
                            }))
                          }
                        />
                        Private
                      </label>
                      <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                        <input
                          type="radio"
                          name={"access"}
                          value="Public"
                          checked={options.access === "Public"}
                          onChange={(e) =>
                            setOptions((prev) => ({
                              ...prev,
                              access: e.target.value,
                            }))
                          }
                        />
                        Public
                      </label>
                    </div>
                  </div>

                  {options.access == "Private" && (
                    <div className="mt-4">
                      <CustomSelect
                        label="Private Users"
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
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 w-full">
            <div className="lg:fixed mx-8 lg:mx-0">
              <div
                className="border-l w-full bg-[#FFFFFF]  rounded flex items-center justify-between lg:-mt-8 p-5 gap-7"
                style={{
                  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <Button
                  type="submit"
                  className={` !px-2 !py-5.5 !w-22 gap-2
                              text-white text-[14px] font-semibold bg-[#5ED84F]
                            focus:shadow-none hover:bg-[#5ED84F] font-muli rounded`}
                >
                  {location.state ? "Update" : "Save"}
                  <LiaCheckSolid color="white" />
                </Button>

                <Button
                  type="button"
                  className={` !px-2 !py-5.5 !w-22 gap-2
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
        </div>
      </form>

      <CropperModal
        showCropper={showCropper}
        setShowCropper={setShowCropper}
        handleCropDone={handleCropDone}
        aspectRatio={1 / 1}
      />
    </div>
  );
}
