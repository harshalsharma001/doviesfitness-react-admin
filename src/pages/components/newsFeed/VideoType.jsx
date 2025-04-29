import React, { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoMdCheckmark } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "../common/CustomSelect";
import thumbnail from "../../../assets/thumbnail.png";

export default function VideoType() {
  const [options, setOptions] = useState({
    type: "square",
    allowComment: "Yes",
    newTag: "Yes",
    allowNotification: "Yes",
    featured: "Yes",
  });

  const [selected, setSelected] = useState([]);

  const createdOptions = [
    { value: "fruit", label: "3fitstyle" },
    { value: "vanilla", label: "Dovies" },
    { value: "mango", label: "MIX MAX TEAM" },
    { value: "strawberry", label: "mindiii" },
    { value: "food", label: "Doviesfitness" },
  ];

  return (
    <div>
      <div className="-mt-6 mx-8 my-8">
        <div className="bg-white p-5 rounded">
          <div className="grid grid-cols-12 space-x-5">
            {/* Left Section */}
            <div className="col-span-12 lg:col-span-8">
              <div className="flex flex-row gap-3 justify-center mb-6 font-comfortaa font-normal text-[14px]">
                <button
                  className={`p-[22px] border border-dotted border-[#5e5bca] cursor-pointer ${
                    options.type === "square"
                      ? "text-white bg-[#5e5bca]"
                      : "text-[#5e5bca]"
                  }`}
                  onClick={() =>
                    setOptions((prev) => ({ ...prev, type: "square" }))
                  }
                >
                  Square
                </button>
                <button
                  className={`p-[22px] border border-dotted border-[#5e5bca] cursor-pointer w-[200px] ${
                    options.type === "full"
                      ? "text-white bg-[#5e5bca]"
                      : "text-[#5e5bca]"
                  }`}
                  onClick={() =>
                    setOptions((prev) => ({ ...prev, type: "full" }))
                  }
                >
                  Full
                </button>
              </div>

              <div
                className={`border-2 border-dashed border-[#6967ce] bg-[#f4f5fa] flex items-center justify-center rounded cursor-pointer ${
                  options.type == "square"
                    ? "max-w-[421px] aspect-[1/1]"
                    : "max-w-[800px] aspect-[16/9]"
                } mx-auto`}
              >
                <div
                  className={`text-gray-500 flex flex-col gap-3 items-center justify-center ${
                    options.type == "square" ? "" : ""
                  }`}
                >
                  <FiUploadCloud size={70} color="#6967ce" />
                  <p className="text-center font-comfortaa text-[18px] text-[#464855] font-normal mx-2">
                    Drag and Drop a Media Files
                  </p>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="col-span-12 lg:col-span-4 text-[#2b335e] mt-13">
              <div className="flex flex-col max-w-[270px]">
                <div className="font-comfortaa text-[#464855] text-[18px] font-bold mb-3">
                  Thumbnail Image
                </div>
                <div className="p-1 border border-[#626e82] rounded bg-[#f9fafd] aspect-[1/1]">
                  <img
                    src={thumbnail}
                    alt="Thumbnail"
                    className="w-full max-w-[270px] object-contain rounded"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center text-center gap-3 mt-8 font-comfortaa font-bold text-[18.2px] text-[#464855]">
            <div>Select a poster image from generated thumbnails</div>
            <div>OR</div>
            <div>Upload a poster image</div>
            <div className="border-2 border-dashed border-[#6967ce] w-full h-full max-h-[65px] max-w-[65px] aspect-[1/1] flex items-center justify-center mt-2 cursor-pointer">
              <FiUploadCloud size={25} color="#6967ce" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded shadow mt-6 grid grid-cols-12">
          <div className="col-span-12 md:col-span-8 space-y-4 text-[#2b335e] font-muli">
            {[
              { key: "allowComment", label: "Allow Comment" },
              { key: "newTag", label: "Display New Tag?" },
              { key: "allowNotification", label: "Allow Notification?" },
              { key: "featured", label: "Featured?" },
            ].map(({ key, label }, idx) => (
              <div key={idx}>
                <p className="text-[#2b335e] font-muli font-normal text-[18px]">
                  {label}
                  {key === "featured" && (
                    <span className="text-[#fa626b]"> *</span>
                  )}
                </p>
                <div className="flex gap-4 mt-1">
                  <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                    <input
                      type="radio"
                      name={key}
                      value="Yes"
                      checked={options[key] === "Yes"}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-2 text-[14px] cursor-pointer">
                    <input
                      type="radio"
                      name={key}
                      value="No"
                      checked={options[key] === "No"}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                    />
                    No
                  </label>
                </div>
              </div>
            ))}

            <div>
              <CustomSelect
                label={"Created By"}
                placeholder={"Please select creator"}
                isMulti
                options={selected.length >= 1 ? [] : createdOptions}
                value={selected}
                onChange={(selectedOptions) => {
                  setSelected(
                    Array.isArray(selectedOptions)
                      ? selectedOptions.slice(0, 1)
                      : [selectedOptions]
                  );
                }}
                noOptionsMessage={() =>
                  selected.length >= 1
                    ? "You can select only 1 item"
                    : "No options"
                }
              />
            </div>

            <div>
              <label className="block font-medium text-[18px] text-[#2b335e] font-muli mb-1">
                Description
              </label>
              <textarea
                className="w-full border rounded p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none placeholder:text-[#9CA3AF]"
                placeholder="Description"
                rows="4"
              />
            </div>

            <div className="flex gap-2 mt-4 font-muli text-[14px] text-[#fff] font-semibold">
              <button className="bg-[#5ed84f] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer">
                Save <IoMdCheckmark size={22} />
              </button>
              <button className="bg-[#fa626b] text-white px-4 py-3 rounded flex items-center gap-1 cursor-pointer">
                Cancel <RxCross2 size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
