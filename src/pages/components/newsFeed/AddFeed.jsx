import React, { useEffect, useState } from "react";
import { FiImage } from "react-icons/fi";
import { FiVideo } from "react-icons/fi";
import ImageType from "./ImageType";
import VideoType from "./VideoType";
import {
  createNewFeed,
  getGuestMasters,
  updateFeedContent,
} from "@/services/APIClient";
import toastr from "toastr";
import { SETTINGS } from "@/utils/statusCodes";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";

export default function addfeed() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeFeed, setActiveFeed] = useState("");
  const [guestOptions, setGuestOptions] = useState([]);
  // const [callChildFunction, setCallChildFunction] = useState(null);

  useEffect(() => {
    if (location.state) {
      setActiveFeed(
        location.state.nf_ContentType == "Image" ? "image" : "video"
      );
    } else {
      setActiveFeed("");
    }
  }, [location.state]);

  useEffect(() => {
    fetchguestMasters();
  }, []);

  const fetchguestMasters = async () => {
    let params = { limit: "", offset: "" };
    try {
      var response = await getGuestMasters(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.guestlist;

        const createdOptions = responseData
          ?.filter((val) => val.eStatus === "Active")
          ?.map((val) => ({
            value: val.iDeviosGuestId,
            label: val.vGuestName,
          }));

        setGuestOptions(createdOptions);
      }
    } catch (error) {}
  };

  const handleCreateFeed = async (options) => {
    const formData = new FormData();

    options.feedId && formData.append("feedId", options.feedId);

    formData.append("contentType", options.contentType);

    if (options.contentType == "image") {
      formData.append("vImage", options.imageFile);
    } else {
      formData.append("vVideo", options.videoFile);
      formData.append("vThumbnail", options.imageFile);
    }

    if (options.contentType == "image") {
      formData.append(
        "contentSizeType",
        options.type == "square" ? "squre" : "portrait"
      );
    } else {
      formData.append(
        "contentSizeType",
        options.type == "square" ? "squre" : "landscape"
      );
    }
    formData.append("description", options.descText);
    formData.append("featured", options.featured);
    formData.append("allowNotification", options.allowNotification);
    formData.append("allowComment", options.allowComment);
    formData.append("displayNewTag", options.newTag);
    formData.append("createdBy", options.id);

    try {
      const response = options.feedId
        ? await updateFeedContent(formData)
        : await createNewFeed(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        toastr.success(response?.settings?.message);
        navigate(ROUTES.NEWS_FEED);
        // callChildFunction();
      } else {
        toastr.error(response?.settings?.message);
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
        {!location.state && (
          <>
            {(activeFeed === "" || activeFeed === "video") && (
              <div
                className="bg-[#464855] py-[10px] px-[12px] rounded cursor-pointer"
                onClick={() => setActiveFeed("image")}
              >
                <FiImage color="white" size={22} />
              </div>
            )}

            {(activeFeed === "" || activeFeed === "image") && (
              <div
                className="bg-[#464855] py-[10px] px-[12px] rounded cursor-pointer"
                onClick={() => setActiveFeed("video")}
              >
                <FiVideo color="white" size={22} />
              </div>
            )}
          </>
        )}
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
          createdOptions={guestOptions}
          feedData={location.state}
          // setCallChildFunction={setCallChildFunction}
        />
      )}
      {activeFeed == "video" && (
        <VideoType
          handleCreateFeed={handleCreateFeed}
          createdOptions={guestOptions}
          feedData={location.state}
        />
      )}
    </>
  );
}
