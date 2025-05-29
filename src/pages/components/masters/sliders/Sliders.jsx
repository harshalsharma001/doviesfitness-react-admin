import React, { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AddSlider from "./AddSlider";

export default function Sliders() {
  const [addSlider, setAddSlider] = useState({ show: false });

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
          <Tabs defaultValue="app">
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

            <TabsContent value="web" className="flex flex-col gap-2 p-3">
              Web Images
            </TabsContent>

            <TabsContent value="app" className="flex flex-col gap-2 p-3">
              App Images
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <AddSlider addSlider={addSlider} setAddSlider={setAddSlider} />
    </>
  );
}
