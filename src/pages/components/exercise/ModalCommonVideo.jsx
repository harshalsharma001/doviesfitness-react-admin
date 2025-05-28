import React from "react";

import { ImCross } from "react-icons/im";

export default function ModalCommonVideo({ setShowModal, showModal }) {
  return (
    <>
      <div
        className={`fixed top-0 right-0 z-[999] h-full
    bg-black/50  flex flex-col items-center  sm:p-4 p-4
   w-full
  `}
      >
        <div className="flex justify-end w-full ">
          <button
            onClick={() => setShowModal(false)}
            className="text-[#FFFFFF] font-comfortaa text-xl "
          >
            <ImCross />
          </button>
        </div>
      </div>
    </>
  );
}
