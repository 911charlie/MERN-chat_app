import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ChatContext = createContext(null);

const ChatProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedChat, setSelectedChat] = useState();
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  //Load userInfo from local storage on Component Mount
  useEffect(() => {
    try {
      const storeduser = localStorage.getItem("userInfo");
      setUser(storeduser ? JSON.parse(storeduser) : null);
    } catch (error) {
      console.error("Error loading user from localStorage:", error);
      localStorage.removeItem("userInfo");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  //Redirect to Home if no user found after Load
  useEffect(() => {
    if (!loading && !user) {
      navigate("/", { replace: true });
    }
  }, [loading, user, navigate]);

  //Listen for storage changes(across browser tabs) + poll for local changes
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "userInfo") {
        try {
          setUser(e.newValue ? JSON.parse(e.newValue) : null);
        } catch (error) {
          setUser(null);
        }
      }
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  /*
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    setUser(userInfo);

    if (!userInfo) {
      navigate("/", { replace: true });
    }
  }, [navigate]);
*/
  return (
    <ChatContext.Provider
      value={{
        user,
        loading,
        setUser,
        selectedChat,
        setSelectedChat,
        chats,
        setChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatState = () => useContext(ChatContext);
export default ChatProvider;
