import React, { useState } from "react";
import { FiImage } from "react-icons/fi";
import { FiVideo } from "react-icons/fi";
import ImageType from "./ImageType";
import VideoType from "./VideoType";
import { createNewFeed } from "@/services/APIClient";
import toastr from "toastr";
import { SETTINGS } from "@/utils/statusCodes";

export default function addfeed() {
  const [activeFeed, setActiveFeed] = useState("");
  // const [callChildFunction, setCallChildFunction] = useState(null);

  const handleCreateFeed = async (options) => {
    const formData = new FormData();

    formData.append("contentType", options.contentType);

    if (options.contentType == "image") {
      formData.append("vImage", options.imageFile);
    } else {
      formData.append("vVideo", options.videoFile);
      formData.append("vThumbnail", options.imageFile);
    }

    formData.append(
      "contentSizeType",
      options.type == "square" ? "Small" : "Large"
    );
    formData.append("description", options.descText);
    formData.append("featured", options.featured);
    formData.append("allowNotification", options.allowNotification);
    formData.append("allowComment", options.allowComment);
    formData.append("displayNewTag", options.newTag);
    formData.append("createdBy", "");

    try {
      const response = await createNewFeed(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        // callChildFunction();
      }
    } catch (error) {}
  };

  return (
    <>
      <div
        className="h-[120px] flex justify-start sm:justify-end gap-4 items-center top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        {activeFeed === "" || activeFeed === "video" ? (
          <div
            className="bg-[#464855] py-[10px] px-[12px] rounded cursor-pointer"
            onClick={() => setActiveFeed("image")}
          >
            <FiImage color="white" size={22} />
          </div>
        ) : null}

        {activeFeed === "" || activeFeed === "image" ? (
          <div
            className="bg-[#464855] py-[10px] px-[12px] rounded cursor-pointer"
            onClick={() => setActiveFeed("video")}
          >
            <FiVideo color="white" size={22} />
          </div>
        ) : null}
      </div>
      {!activeFeed && (
        <>
          <div className="flex justify-center flex-col gap-7 -mt-6 sm:flex-row px-6">
            <div
              className="py-5 px-16 rounded bg-white cursor-pointer flex justify-center shadow"
              onClick={() => setActiveFeed("image")}
            >
              <FiImage color="#2b335e" size={98} />
            </div>
            <div
              className="py-5 px-16 rounded bg-white cursor-pointer flex justify-center "
              onClick={() => setActiveFeed("video")}
            >
              <FiVideo color="#2b335e" size={98} />
            </div>
          </div>
          <div className="flex justify-center items-center mt-8 p-6">
            <div className="font-muli text-[19px] text-[#6b6f80] font-normal">
              Whatever you will upload from here this will show on your news
              feeds
            </div>
          </div>
        </>
      )}
      {activeFeed == "image" && (
        <ImageType
          handleCreateFeed={handleCreateFeed}
          // setCallChildFunction={setCallChildFunction}
        />
      )}
      {activeFeed == "video" && (
        <VideoType handleCreateFeed={handleCreateFeed} />
      )}
    </>
  );
}
