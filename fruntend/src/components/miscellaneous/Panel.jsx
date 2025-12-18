import React, { useState } from "react";
import ChatLoading from "../ChatLoading";
import UserListItem from "../UseAvatar/UserListItem";
import axios from "axios";
import { ChatState } from "../../context/ChatProvider";

const Panel = ({ user }) => {
  const [setSelectedChat, chats, setChats] = ChatState();

  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);

  const handleSearch = async () => {
    if (!search) {
      alert("Please enter something in search");
      return;
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await axios.get(
        `http://localhost:5000/api/user?search=${search}`,
        config
      );
      setLoading(false);
      setSearchResult(response.data);
      console.log("Search results:", searchResult);
    } catch (error) {
      alert("Error Occurred! " + error.message);
      setLoading(false);
    }
  };

  const accessChat = async (userId) => {
    try {
      setLoadingChat(true);

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post(
        `http://localhost:5000/api/chat`,
        { userId },
        config
      );
      setSelectedChat(data);
      setLoadingChat(false);
      onclose();
    } catch (error) {
      alert("Error fetching the chat! " + error.message);
      setLoadingChat(false);
    }
  };

  return (
    <>
      <div>
        <div className="relative mt-1">
          <label className="block text-sm font-medium">
            Search with name/email<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-500 rounded-md w-3/4 p-2 mt-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Enter user's name/email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white ml-4 py-2 px-3 mt-2 rounded-md shadow hover:bg-blue-800 transition"
            onClick={handleSearch}
          >
            Go
          </button>
          {loading ? (
            <ChatLoading />
          ) : (
            searchResult?.map((user) => (
              <UserListItem
                key={user._id}
                user={user}
                handleFunction={() => accessChat(user._id)}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Panel;
