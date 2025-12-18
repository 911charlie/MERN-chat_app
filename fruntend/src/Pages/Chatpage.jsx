import { ChatState } from "../context/ChatProvider";
import SideDrawer from "../components/miscellaneous/SideDrawer";
import MyChats from "../components/MyChats";
import ChatBox from "../components/ChatBox";

const Chatpage = () => {
  // Destructure the user state from ChatState
  const { user } = ChatState();

  return (
    <div className="w-auto">
      {<SideDrawer />}
      <div className="flex justify-between h-screen w-full p-10">
        {user && <MyChats />}
        {user && <ChatBox />}
      </div>
    </div>
  );
};

export default Chatpage;
