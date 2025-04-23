import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import React from "react";

export default function Dashboard() {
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
      borderColor: "#00c9ff",
    },
    {
      title: "Diet Plan",
      count: 15,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#00c9ff",
    },
    {
      title: "News feed",
      count: 27,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#00c9ff",
    },
    {
      title: "Stream",
      count: 20,
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#00c9ff",
    },
    {
      title: "Exclusive",
      count: "Visibility",
      icon: <Users className="text-gray-600" size={24} />,
      borderColor: "#00c9ff",
    },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl  mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3  gap-6">
        {cardsData.map((card, index) => (
          <Card
            key={index}
            //  className="shadow-md border-0 w-full"
            className="shadow-md border-0 w-full transform transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
          >
            <div className="bg-white h-full w-full">
              <CardContent
                className={`p-6  border-t-[4px]`}
                style={{ borderTopColor: card.borderColor }}
              >
                <div className="text-sm text-[#464855] text-left mb-5 ">
                  {card.title}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold  text-[#464855]">
                    {card.count}
                  </div>
                  {card.icon}
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
