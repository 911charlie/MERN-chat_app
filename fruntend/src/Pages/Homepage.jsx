import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";

const Homepage = () => {
  const [activeTab, setActiveTab] = useState("signup");

  const navigate = useNavigate();
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    //if (user) navigate("/chats", { replace: true });
  }, [navigate]);

  return (
    <>
      <div className="min-h-screen flex flex-col items-center">
        {/* Parent container */}
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-5 mt-15 text-center">
            <h2 className="text-3xl font-semibold bg-white text-gray-700 px-8 py-4 rounded-md shadow-lg">
              ChatApp
            </h2>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-8 w-full">
            {/* Tabs */}
            <div className="flex mb-6 bg-gray-100 rounded-full">
              <button
                className={`flex-1 py-2 rounded-full hover:text-blue-700 cursor-pointer ${
                  activeTab === "signup"
                    ? "bg-white text-blue-600 font-semibold shadow"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab("signup")}
              >
                Sign Up
              </button>
              <button
                className={`flex-1 py-2 rounded-full hover:text-blue-700 cursor-pointer ${
                  activeTab === "login"
                    ? "bg-white text-blue-600 font-semibold shadow"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>
            </div>

            {/* Sign Up Form */}
            {activeTab === "signup" && <Signup />}

            {/* Login Form */}
            {activeTab === "login" && <Login />}
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
