import React from "react";
import { useModal } from "../hooks/useModal";

const Modal = ({ children }: { children: React.ReactNode }) => {
  const { isOpen, closeModal } = useModal();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <button
        className="absolute inset-0 bg-black opacity-50"
        onClick={closeModal}
      >
        X
      </button>
      <div className="bg-white rounded-lg overflow-hidden shadow-lg z-10">
        {children}
      </div>
    </div>
  );
};

export default Modal;
