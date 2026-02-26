import { Card, CardContent } from "@/components/ui/card";
import { getDashBoardDetails, updateVisibility } from "@/services/APIClient";
import { ROUTES } from "@/utils/constants";
import { SETTINGS } from "@/utils/statusCodes";
import { Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { BiHomeAlt } from "react-icons/bi";
import { CiApple } from "react-icons/ci";
import { LuUsers } from "react-icons/lu";
import { VscDeviceCameraVideo } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import toastr from "toastr";

export default function Dashboard() {
  const navigate = useNavigate();
  const [visibility, setVisibility] = useState(true);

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
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
      dataKey: "userCount",
    },
    {
      title: "All Exercise",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
      dataKey: "exercisesCount",
      link: ROUTES.EXERCISE_LIBRARY,
    },
    {
      title: "Workout",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#fa626b",
      dataKey: "workoutCount",
    },
    {
      title: "Workout (Plan)",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
      dataKey: "programCount",
    },
    {
      title: "Diet Plan",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
      dataKey: "dietPlanCount",
      link: ROUTES.DIET_PLANS,
    },
    {
      title: "News feed",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
      dataKey: "newsFeedCount",
      link: ROUTES.NEWS_FEED,
    },
    {
      title: "Stream",
      count: "",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
      dataKey: "streamWorkoutCount",
    },
    {
      title: "Exclusive",
      count: "Visibility",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#28afd0",
      dataKey: null,
    },
  ].map((card, index) => ({
    ...card,
    icon: iconArray[index % iconArray.length],
  }));

  const [cardsRecords, setCardsRecords] = useState(cardsData);

  useEffect(() => {
    fetchDashBoardData();
  }, []);

  const fetchDashBoardData = async () => {
    try {
      const response = await getDashBoardDetails();
      if (response?.settings?.success == SETTINGS.ONE) {
        const responseData = response?.data;
        const updatedCards = cardsData.map((config) => ({
          ...config,
          count: config.dataKey
            ? responseData?.[config.dataKey] ?? 0
            : config.count,
        }));
        setCardsRecords(updatedCards);
      }
    } catch (error) {}
  };

  const handleUpdateVisibility = async (e) => {
    const isChecked = e.target.checked;
    const formData = new FormData();
    formData.append("status", isChecked);

    try {
      const response = await updateVisibility(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        setVisibility(isChecked);
        toastr.success("Status updated successfully!");
      }
    } catch (error) {}
  };

  return (
    <div className=" mx-auto ">
      <div
        className="bg-amber-700 h-[120px] items-center p-8 "
        style={{
          backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3  gap-7 ">
          {cardsRecords.map((card, index) => (
            <Card
              key={index}
              className="shadow-md border-0 w-full  transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]
              active:scale-95"
            >
              <div className="bg-white h-full w-full cursor-pointer">
                <CardContent
                  className="p-5 border-t-[3px]"
                  style={{ borderTopColor: card.borderColor }}
                  onClick={() => card.link && navigate(card.link)}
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
                        <input
                          type="checkbox"
                          checked={visibility}
                          onChange={(e) => handleUpdateVisibility(e)}
                        />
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
