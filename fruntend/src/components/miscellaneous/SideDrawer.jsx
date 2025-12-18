import React, { useState, useRef, useEffect, useCallback } from "react";
import { FaBell } from "react-icons/fa";
import { ChatState } from "../../context/ChatProvider";
import ProfileModel from "./ProfileModel";
import { useNavigate } from "react-router-dom";
import Panel from "./Panel";

const SideDrawer = () => {
  // const [Search, setSearch] = useState("");
  // const [SearchResult, setSearchResult] = useState([]);
  // const [Loading, setLoading] = useState(false);
  // const [LoadingChat, setLoadingChat] = useState(false);

  const { user } = ChatState();

  if (!user) {
    console.log("No user found, not rendering SideDrawer");
    return null; // or a loading indicator
  }

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [panelopen, setPanelopen] = useState(false);
  const menuRef = useRef(null);

  // Logout functionality
  const logoutHandler = useCallback(() => {
    localStorage.removeItem("userInfo");
    navigate("/");
    setOpen(false);
  }, [navigate]);

  // Close Dropdown menu when clicking someplace else
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="flex justify-between items-center bg-neutral-700 p-3">
        <div ref={menuRef}>
          <button
            className="flex items-center gap-2 text-white"
            onClick={() => setPanelopen(true)}
          >
            <i className="fa-solid fa-magnifying-glass"></i>
            <span>Search User</span>
          </button>

          {/* Panel Component for Searching Users */}
          {panelopen && (
            <div className="absolute top-12 left-3 z-10 bg-black">
              <div
                className="fixed inset-0 bg-black/60 bg-opacity-40"
                onClick={() => setPanelopen(true)}
              ></div>
              <div className="fixed top-0 left-0 w-75 h-full bg-white shadow p-4 overflow-auto">
                <Panel user={user}></Panel>
              </div>
            </div>
          )}
        </div>

        <span className="text-white text-2xl font-bold">Chat App</span>

        {/* Notification & Profile section */}
        <div>
          <button className="p-1 rounded-full hover:bg-red-300 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-red-900 focus:ring-red-400">
            <FaBell className="h-7 w-7 text-red-700" />
            {/* <MenuList></MenuList */}
          </button>

          <div className="relative inline-block text-left ml-4" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex items-center rounded-md bg-neutral-600 px-4 py-1 text-sm font-medium text-neutral-400 shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <img
                src={user.pic}
                alt={user.name}
                className="w-8 h-8 rounded-full cursor-pointer"
              />
              <svg
                className="ml-5 h-4 w-4 text-black"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Dropdown menu, show/hide based on menu state. */}
            {open && (
              <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 ring-opacity-5 focus:outline-none z-20">
                <div className="py-1 text-sm text-gray-700">
                  <ProfileModel user={user}>
                    <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      My Profile
                    </button>
                  </ProfileModel>
                  <div className="my-1 h-px bg-gray-200" />
                  <button
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    onClick={logoutHandler}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SideDrawer;
