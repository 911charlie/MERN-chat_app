import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";

const Signup = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [pwd, setPwd] = useState();
  const [confirmPwd, setConfirmPwd] = useState();
  const [pic, setPic] = useState();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const postDetails = (pics) => {
    setLoading(true);
    if (pics === undefined) {
      alert("Please Select an Image!");
      return;
    }

    if (pics.type === "image/jpeg" || pics.type === "image/png") {
      const data = new FormData();
      data.append("file", pics);
      data.append("upload_preset", "MERNchatAPP");
      data.append("cloud_name", "arnavcoder");
      fetch("https://api.cloudinary.com/v1_1/arnavcoder/image/upload", {
        method: "post",
        body: data,
      })
        .then((res) => res.json())
        .then((data) => {
          setPic(data.url.toString());
          console.log(data);
        })
        .catch((err) => {
          console.log(err);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      alert("please select an image");
      setLoading(false);
      return;
    }
  };

  const submitHandler = async () => {
    setLoading(true);
    // Validations
    if (!name || !email || !pwd || !confirmPwd) {
      alert("Please fill all the fields");
      setLoading(false);
      return;
    }
    if (pwd != confirmPwd) {
      alert("Passwords do not match");
      setLoading(false);
      return;
    }

    // Submission (data that we send will be in Application/JSON format. Hence we need to set headers accordingly for our request)
    try {
      const config = {
        headers: {
          "Content-type": "application/json",
        },
      };
      const userData = {
        name,
        email,
        password: pwd,
        pic,
      };

      // POST req API Call
      const { data } = await axios.post(
        "http://localhost:5000/api/user",
        userData,
        config
      );
      alert("Registration Successful");
      console.log("Registration data=======>>>>>", data);

      localStorage.setItem("userInfo", JSON.stringify(data));
      setLoading(false);
      navigate("/chats");
    } catch (error) {
      alert("Error Occurred! " + error.response.data.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <form className="flex flex-col gap-2">
        <div>
          <label className="block text-sm font-medium">
            Name<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-500 rounded-md w-full px-3 py-1.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Enter your Name"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Email Address<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-500 rounded-md w-full px-3 py-1.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="email"
            placeholder="Enter your Email Address"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Password<span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1">
            <input
              className="border border-gray-500 rounded-md w-full px-3 py-1.5 pr-16 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              onChange={(e) => setPwd(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-2 top-2.5 rounded bg-gray-300 px-2 py-1 cursor-pointer text-xs text-blue-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">
            Confirm Password<span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1">
            <input
              className="border border-gray-500 rounded-md w-full px-3 py-1.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPwd(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-2 top-2.5 bg-gray-300 px-2 py-1 rounded cursor-pointer text-xs text-blue-700"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Upload your Picture
          </label>
          <input
            className="block text-sm file:px-2 file:py-0.5 file:m-1 file:border file:rounded file:bg-gray-200 file:cursor-pointer"
            accept="image/*"
            type="file"
            onChange={(e) => postDetails(e.target.files[0])}
          />
        </div>

        <button
          className="bg-blue-500 text-white py-2 mt-2 rounded-md shadow hover:bg-blue-800 transition"
          type="submit"
          onClick={submitHandler}
          disabled={loading}
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin inline-block mr-2" />
              Uploading...
            </>
          ) : (
            "Sign Up"
          )}
        </button>
      </form>
    </div>
  );
};

export default Signup;

// CLOUDINARY_URL=cloudinary://357896767169767:9I8d5RdaVH_hAxa1ib0bEiKiT70@arnavcoder
