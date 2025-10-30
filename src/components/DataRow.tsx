import React from "react";
import { useModal } from "../hooks/useModal";

interface DataRowProps {
  onRender: React.ReactNode;
  data: {
    name: string;
    email: string;
    body: string;
  }
}

const DataRow: React.FC<DataRowProps> = ({ onRender, data }) => {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <div
        onClick={openModal}
        className="cursor-pointer transition p-2 rounded"
      >
        {onRender}
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-2xl relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 hover:text-gray-800 cursor-pointer text-rose-500"
            >
              ✕
            </button>
            <h2 className="text-lg font-semibold mb-4">Details</h2>
            <div className="text-gray-700">
              <h3 className="font-bold">Name</h3>
              <p>{data.name}</p>
            </div>
            <div className="text-gray-700">
              <h3 className="font-bold">Email</h3>
              <p>{data.email}</p>
            </div>
            <div className="text-gray-700">
              <h3 className="font-bold">Comment</h3>
              <p>{data.body}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DataRow;
