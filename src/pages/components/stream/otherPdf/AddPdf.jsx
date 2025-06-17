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
import { addOtherPdf, editOtherPdf } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { FaPlus } from "react-icons/fa6";
import toastr from "toastr";
import { cleanInputSpaces, ROUTES } from "@/utils/constants";
import { useLocation, useNavigate } from "react-router-dom";

export default function AddPdf() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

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
  const [showError, setShowError] = useState("");

  useEffect(() => {
    if (location.state) {
      const data = location.state;

      setValue("pdfName", data.vPdfName);
      setValue("description", data.vDescription);
      setImageSrc(data.vImage);

      const fileName = data.vPdf.split("stream_workout_pdf/")[1];
      setPdfFile(data.vPdf);
      setPdfName(fileName);
    } else {
      setImageSrc(null);
      setValue("pdfName", "");
      setPdfFile(null);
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

  const handlePdfChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.type !== "application/pdf") {
        setShowError("Only PDF files are allowed.");
        setPdfFile(null);
        return;
      }

      const maxSizeMB = 20;
      const maxSizeBytes = maxSizeMB * 1024 * 1024;

      if (file.size > maxSizeBytes) {
        toastr.error("Pdf size should be less than 20MB");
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

    const { pdfName, description } = data;

    const formData = new FormData();

    location.state &&
      formData.append("streamPdfId", location.state.iStreamPdfId);

    formData.append("image", imageFile);
    formData.append("pdfName", pdfName);
    formData.append("vPdf", pdfFile);
    formData.append("description", description);

    try {
      const response = location.state
        ? await editOtherPdf(formData)
        : await addOtherPdf(formData);

      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        navigate(ROUTES.STREAM_OTHER_PDF);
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
    navigate(ROUTES.STREAM_OTHER_PDF);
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
          {location.state ? "Edit" : "Add"} Other PDF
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
                  PDF Name <span className="text-[#FA626B] ml-1.5">*</span>
                </div>
                <Input
                  type="text"
                  placeholder="PDF Name"
                  className=" py-5 text-base border-[#cacfe7] mt-2 pl-5 rounded !shadow-none
                 text-[#3B4781] placeholder:text-[#cacfe7] [placeholder-font-weight:800] border-[1px]  focus:border-[#6967CE] focus-visible:outline-none"
                  {...register("pdfName", validationRules.pdfName)}
                  onInput={cleanInputSpaces}
                />
                {errors.pdfName && (
                  <p className="text-[#FF0000] text-sm mt-1">
                    {errors.pdfName.message}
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
