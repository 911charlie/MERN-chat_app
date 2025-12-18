import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";

const ProfileModel = ({ user, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      {children ? (
        <span onClick={handleOpen} className="cursor-pointer">
          {children}
        </span>
      ) : (
        <button onClick={handleOpen} type="button">
          <FaRegEye className="w-8 h-8 mr-2 hover:text-blue-500" />
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          aria-modal="true"
          role="dialog"
        >
          <div className="relative w-full max-w-lg rounded-lg bg-white shadow-lg">
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Close"
            >
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <div className="px-6 pt-6 text-center">
              <h2 className="text-3xl font-semibold tracking-tight">
                {user.name}
              </h2>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 px-6 py-6">
              <img
                src={user.pic}
                alt={user.name}
                className="w-32 h-32 rounded-full mx-auto"
              />
              <p className="text-xl">
                Email: <span className="font-medium">{user.email}</span>
              </p>
            </div>

            <div className="flex justify-end px-6 py-3 border-t">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileModel;
