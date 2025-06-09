import React from "react";
import { ImCross } from "react-icons/im";

export default function ModalCommonVideo({ setShowModal, showModal }) {
  if (!showModal.show) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-black/70 flex items-start justify-center p-4">
      {/* Close Button */}
      <button
        onClick={() => setShowModal({ show: false, url: "" })}
        className="absolute top-5 right-5 text-white text-2xl z-50"
      >
        <ImCross size={20} />
      </button>

      {/* Video container */}
      <div className="relative top-12">
        <video
          src={showModal.url}
          controls
          autoPlay
          className="max-w-[640px] w-full h-[360px] rounded shadow-xl"
        />
      </div>
    </div>
  );
}
