import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import doviesFly from "../../assets/doviesFly.png";
import { MdMenu } from "react-icons/md";
import { FiBell } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { IoIosPower } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutClear } from "@/redux/slices/authSlice";
import { handleAdminLogout } from "@/services/APIClient";
import { SETTINGS } from "@/utils/statusCodes";

export default function Header({
  collapsed,
  setCollapsed,
  toggled,
  setToggled,
  broken,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [openPopover, setOpenPopover] = useState(false);

  const handleLogout = async () => {
    const formData = new FormData();
    formData.append("device-id ", import.meta.env.VITE_APP_DEVICE_ID);

    try {
      const response = await handleAdminLogout(formData);
      if (response?.settings?.success == SETTINGS.ONE) {
        dispatch(userLogoutClear());
        navigate(ROUTES.LOGIN);
      }
    } catch (error) {}
  };

  return (
    <div
      className="h-[65px] flex justify-between items-center p-8 w-full sticky top-0 z-10"
      style={{
        backgroundImage: "linear-gradient(to right, #9f78ff, #32cafe)",
      }}
    >
      <div>
        <MdMenu
          color="white"
          size={24}
          className="cursor-pointer"
          onClick={() => {
            if (broken) {
              setCollapsed(false);
              setToggled(!toggled);
            } else {
              setCollapsed(!collapsed);
            }
          }}
        />
      </div>
      <div className="flex items-center gap-6">
        <div>
          <FiBell color="white" size={22} className="cursor-pointer" />
        </div>
        <div>
          <Popover open={openPopover} onOpenChange={setOpenPopover}>
            <PopoverTrigger asChild>
              <Avatar className="cursor-pointer h-[36px] w-[36px]">
                <AvatarImage
                  src={userInfo?.image || doviesFly}
                  alt="doviesFly"
                />
                <AvatarFallback></AvatarFallback>
              </Avatar>
            </PopoverTrigger>

            <PopoverContent
              align="start"
              side="bottom"
              sideOffset={8}
              className="relative w-[150px] bg-white border border-gray-300 shadow-md rounded-md right-[12px] top-2 p-0 -left-6"
            >
              {/* Triangle/Arrow */}
              <div className="absolute top-[-6px] right-[26px] w-3 h-3 bg-white border-gray-300 rotate-45 z-10"></div>

              {/* Content */}
              <div className="flex flex-col text-[#2a2e30] font-normal text-[14px] font-comfortaa">
                <div
                  className="flex items-center gap-2 cursor-pointer p-3 rounded"
                  onClick={() => {
                    setOpenPopover(false);
                    navigate(ROUTES.PROFILE);
                  }}
                >
                  <div className="ml-2">
                    <FiUser size={14} className="cursor-pointer" />
                  </div>
                  <div>Edit Profile</div>
                </div>
                <div className="border-t border-[#e4e5ec] border-1" />

                {/* <div className="flex items-center gap-2 cursor-pointer hover:bg-[#f9fafd] p-3 rounded">
                  <div className="ml-2">
                    <FiUser size={14} className="cursor-pointer" />
                  </div>
                  <div>My Profile</div>
                </div>
                <div className="border-t border-[#e4e5ec] border-1" /> */}

                <div
                  className="flex items-center gap-2 cursor-pointer p-3 rounded"
                  onClick={() => handleLogout()}
                >
                  <div className="ml-2">
                    <IoIosPower size={14} className="cursor-pointer" />
                  </div>
                  <div>Logout</div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}
