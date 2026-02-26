import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AddSlider from "./AddSlider";
import { deleteSlidersData, getSlidersData } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";
import { MdCancel } from "react-icons/md";
import { SweetDelete } from "../../common/modal/SweetDelete";
import toastr from "toastr";
import ImageWithSkeleton from "../../common/imageWithSkeleton/ImageWithSkeleton";

export default function Sliders() {
  const [addSlider, setAddSlider] = useState({ show: false });
  const [activeTab, setActiveTab] = useState("web");
  const [sliderData, setSliderData] = useState({
    web: [],
    app: { iPad: [], mobile: [] },
  });

  useEffect(() => {
    fetchSliderData();
  }, [activeTab]);

  const fetchSliderData = async () => {
    let params = { imageType: activeTab };

    try {
      const response = await getSlidersData(params);
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.settings?.data?.sliderList;

        if (activeTab == "app") {
          setSliderData((prev) => ({
            ...prev,
            [activeTab]: {
              iPad: responseData.ipad || [],
              mobile: responseData.mobile || [],
            },
          }));
        } else {
          setSliderData((prev) => ({
            ...prev,
            [activeTab]: responseData?.web || [],
          }));
        }
      }
    } catch (error) {}
  };

  const handleDeleteConfirm = async (id, type) => {
    const postData = new FormData();
    postData.append("imageId", id);
    postData.append("imageType", type);

    try {
      const response = await deleteSlidersData(postData);
      if (response?.settings?.success == SETTINGS.ONE) {
        fetchSliderData();
        toastr.success(response?.settings?.message);
      } else {
        toastr.error(response?.settings?.message);
      }
    } catch (error) {}
  };

  const handleDeleteImage = (id, type) => {
    SweetDelete({
      title: "Are you sure?",
      text: "You will not be able to recover this image",
      icon: "warning",
      onConfirm: () => handleDeleteConfirm(id, type),
    });
  };

  const handleShowModal = () => {
    setAddSlider({ show: true });
  };

  return (
    <>
      <div
        className="h-[120px] top-0 w-full z-0 p-8"
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="flex justify-between items-center">
          <div className="text-white text-[21px] font-comfortaa font-bold">
            Sliders
          </div>

          <div className="flex flex-wrap justify-start items-center gap-4">
            <div
              className="bg-[#6967CE] text-white px-4 py-2.5 rounded flex items-center gap-1 cursor-pointer h-10.5 font-semibold text-sm font-muli"
              onClick={() => handleShowModal()}
            >
              <div>
                <FaPlus size={12} />
              </div>
              <div>Add Image</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 -mt-8">
        <div className="bg-white rounded p-6 flex flex-col overflow-x-auto shadow">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="flex flex-wrap gap-1 bg-white p-0 mb h-auto">
              <TabsTrigger
                value="web"
                className="px-4 py-3 rounded bg-white text-[#6967ce] transition-all 
    data-[state=active]:bg-[#6967ce] data-[state=active]:text-white cursor-pointer text-[14px]"
              >
                Web Images
              </TabsTrigger>
              <TabsTrigger
                value="app"
                className="px-4 py-3 rounded bg-white text-[#6967ce] transition-all 
    data-[state=active]:bg-[#6967ce] data-[state=active]:text-white cursor-pointer text-[14px]"
              >
                App Images
              </TabsTrigger>
            </TabsList>

            <TabsContent value="web" className="flex flex-col gap-2 mt-2">
              <div className="flex gap-3 flex-wrap gap-y-6">
                {sliderData.web.map((val) => (
                  <div className="relative" key={val.id}>
                    {/* <img
                      src={val.image}
                      className="w-[256px] h-auto rounded-tr-[15px]"
                    /> */}
                    <ImageWithSkeleton
                      src={val.image}
                      alt="Preview"
                      className="w-[256px] h-auto rounded-tr-[15px]"
                    />
                    <div className="absolute -right-[10px] -top-[10px]">
                      <MdCancel
                        size={22}
                        className="cursor-pointer"
                        onClick={() => handleDeleteImage(val.id, "web")}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="app" className="flex flex-col gap-2 p-3">
              <div className="font-normal text-[18px] font-comfortaa text-[#464855]">
                Ipad Image
              </div>
              <div className="flex gap-3 flex-wrap gap-y-6">
                {sliderData.app.iPad.map((val) => (
                  <div className="relative" key={val.id}>
                    {/* <img src={val.image} className="w-[256px] h-auto h-auto rounded-tr-[15px]" /> */}
                    <ImageWithSkeleton
                      src={val.image}
                      alt="Preview"
                      className="w-[256px] h-auto rounded-tr-[15px]"
                    />
                    <div className="absolute -right-[10px] -top-[10px]">
                      <MdCancel
                        size={22}
                        className="cursor-pointer"
                        onClick={() => handleDeleteImage(val.id, "ipad")}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="font-normal text-[18px] font-comfortaa text-[#464855] mt-4">
                Mobile Image
              </div>
              <div className="flex gap-3 flex-wrap gap-y-6">
                {sliderData.app.mobile.map((val) => (
                  <div className="relative" key={val.id}>
                    {/* <img
                      src={val.image}
                      className="w-[160px] h-auto rounded-tr-[15px]"
                    /> */}
                    <ImageWithSkeleton
                      src={val.image}
                      alt="Preview"
                      className="w-[160px] h-auto rounded-tr-[15px]"
                    />
                    <div className="absolute -right-[10px] -top-[10px]">
                      <MdCancel
                        size={22}
                        className="cursor-pointer"
                        onClick={() => handleDeleteImage(val.id, "mobile")}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <AddSlider
        addSlider={addSlider}
        setAddSlider={setAddSlider}
        fetchSliderData={fetchSliderData}
      />
    </>
  );
}
