import React, { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { IoMdCheckmark } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "../common/CustomSelect";

export default function ImageType() {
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
    <div className="-mt-6 mx-8 my-8">
      <div className="grid grid-cols-12 gap-x-6 gap-y-4">
        {/* Left Section - Image Upload (4 columns on md+, full width on mobile) */}
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-white p-5 rounded shadow w-full">
            <div className="border-2 border-dashed border-[#0500ff] bg-[#f4f5fa] flex items-center justify-center rounded cursor-pointer w-full max-w-[320px] mx-auto">
              <div
                className={`text-gray-500 flex flex-col gap-3 items-center justify-center ${
                  options.type == "square" ? "aspect-[1/1]" : "aspect-[3/4]"
                }`}
              >
                <FiUploadCloud size={70} color="#6967ce" />
                <p className="text-center font-comfortaa text-[18px] text-[#464855] font-normal mx-2">
                  Please select image to upload
                </p>
              </div>
            </div>
            <p className="font-muli text-[14px] mt-0.5 mb-6 text-[#6b6f80] mx-auto max-w-[320px]">
              Please upload at least 444x444 dimensions image.
            </p>
          </div>
        </div>

        {/* Right Section - Form (8 columns on md+, full width on mobile) */}
        <div className="col-span-12 lg:col-span-8 text-[#2b335e] font-muli">
          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="flex gap-4 text-[14px]">
              <label className="flex items-center gap-2 text-[#2b335e] cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="square"
                  checked={options.type === "square"}
                  onChange={(e) =>
                    setOptions((prev) => ({ ...prev, type: e.target.value }))
                  }
                />
                Square
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="portrait"
                  checked={options.type === "portrait"}
                  onChange={(e) =>
                    setOptions((prev) => ({ ...prev, type: e.target.value }))
                  }
                />
                Portrait
              </label>
            </div>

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
                className="w-full border rounded p-2 min-h-[60px] focus:border-[#6967ce] focus:outline-none"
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
