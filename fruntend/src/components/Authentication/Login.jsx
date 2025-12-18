import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";
import { ChatState } from "../../context/ChatProvider";

const Login = () => {
  const { setUser } = ChatState();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!email || !pwd) {
      alert("Please fill all the fields");
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      // POST req API Call
      const { data } = await axios.post(
        "http://localhost:5000/api/user/login",
        { email, password: pwd },
        { headers: { "Content-Type": "application/json" } }
      );
      alert("Login Successful");
      console.log("Login data=======>>>>>", data);

      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data);
      navigate("/chats");
    } catch (error) {
      alert("Error Occurred! " + error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form className="flex flex-col gap-3" onSubmit={submitHandler}>
        <div>
          <label className="block text-sm font-medium">
            Email Address<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-500 rounded-md w-full p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">
            Password<span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1">
            <input
              className="border border-gray-500 rounded-md w-full p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={pwd}
              required
              onChange={(e) => setPwd(e.target.value)}
            />
            <button
              type="button"
              className="absolute right-2 top-3 bg-gray-300 rounded px-2 py-1 cursor-pointer text-xs text-blue-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          className="bg-blue-500 text-white py-2 mt-2 rounded-md shadow hover:bg-blue-800 transition"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin inline-block mr-2" />
              Logging In...
            </>
          ) : (
            "Login"
          )}
        </button>

        <button
          className="bg-emerald-700 text-white py-2 mt-2 rounded-md shadow hover:bg-emerald-800 transition"
          type="button"
          onClick={() => {
            setEmail("guest@example.com");
            setPwd("12345");
          }}
        >
          Get Guest User Credentials
        </button>
      </form>
    </div>
  );
};

export default Login;
