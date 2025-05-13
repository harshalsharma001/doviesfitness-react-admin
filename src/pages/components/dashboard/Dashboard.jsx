import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import React from "react";
import { BiHomeAlt } from "react-icons/bi";
import { CiApple } from "react-icons/ci";
import { LuUsers } from "react-icons/lu";
import { VscDeviceCameraVideo } from "react-icons/vsc";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const userDetails = useSelector((state) => state.auth);
  console.log(userDetails, "userDetails");

  const iconArray = [
    <LuUsers className="text-gray-600" size={28} />,
    <i className="flaticon-gym-2 " />,
    <i className="flaticon-gym" />,
    <i className="flaticon-weekly" />,
    <CiApple className="text-gray-600" size={30} />,
    <BiHomeAlt className="text-gray-600" size={30} />,
    <VscDeviceCameraVideo className="text-gray-600" size={35} />,
  ];
  const cardsData = [
    {
      title: "All Users",
      count: 246,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
    },
    {
      title: "All Exercise",
      count: 28,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
    },
    {
      title: "Workout",
      count: 56,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
    },
    {
      title: "Workout (Plan)",
      count: 32,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
    },
    {
      title: "Diet Plan",
      count: 15,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
    },
    {
      title: "News feed",
      count: 27,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
    },
    {
      title: "Stream",
      count: 20,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
    },
    {
      title: "Exclusive",
      count: "Visibility",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
    },
  ].map((card, index) => ({
    ...card,
    icon: iconArray[index % iconArray.length],
  }));

  return (
    <div className=" mx-auto ">
      <div
        className="bg-amber-700 h-[120px] items-center p-8 "
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3  gap-7 ">
          {cardsData.map((card, index) => (
            <Card
              key={index}
              className="shadow-md border-0 w-full  transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]
              active:scale-95"
            >
              <div className="bg-white h-full w-full">
                <CardContent
                  className="p-5 border-t-[3px]"
                  style={{ borderTopColor: card.borderColor }}
                >
                  <div
                    className="text-[1.12rem] font-bold tracking-[0.05rem] font-comfortaa  text-[#464855] text-left mb-7 "
                    style={{ fontWeight: "700", fontSize: "15.8px" }}
                  >
                    {card.title}
                  </div>
                  <div className="flex items-center justify-between  mt-5">
                    <div
                      className="text-2xl font-bold font-comfortaa text-[#464855]"
                      style={{
                        fontWeight: card.count === "Visibility" ? "700" : "400",
                        fontSize: card.count === "Visibility" ? "20px" : "28px",
                      }}
                    >
                      {card.count}
                    </div>
                    {card.count === "Visibility" ? (
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider round"></span>
                      </label>
                    ) : (
                      card.icon
                    )}
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
