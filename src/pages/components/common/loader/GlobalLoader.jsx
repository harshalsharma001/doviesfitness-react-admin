import React from "react";
import { useSelector } from "react-redux";

const GlobalLoader = () => {
  const { isLoading } = useSelector((state) => state.auth);

  if (!isLoading) return null;

  return (
    <div
      id="spinner-container"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#00000033] pointer-events-auto"
    >
      <div className="flex justify-center">
        <div className="w-10 h-10 border-4 border-[#6967ce] border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default GlobalLoader;
