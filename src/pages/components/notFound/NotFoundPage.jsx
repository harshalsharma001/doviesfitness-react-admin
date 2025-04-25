import { ROUTES } from "@/utils/constants";
import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div className="flex flex-col justify-center items-center h-screen text-center bg-[#f8f9fa] text-[#333] px-3 font-comfortaa">
    <h1 className="text-[6rem] m-0 text-[#dc3545] font-bold">404</h1>
    <h2 className="text-xl mb-2 font-bold uppercase">Oops! Page Not Found</h2>
    <p className="text-base mb-5 max-w-[550px] text-gray-500 font-medium">
      Sorry but the page you are looking for does not exist, has been removed,
      name changed or it's temporarily unavailable.
    </p>
    <Link
      to={ROUTES.DASHBOARD}
      className="text-white font-bold px-6 py-2 rounded-full transition duration-300 hover:opacity-90 bg-[linear-gradient(to_right,_rgb(159,120,255),_rgb(50,202,254))]"
    >
      Back to home
    </Link>
  </div>
);

export default NotFoundPage;
