import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Homepage";
import Chat from "./Pages/Chatpage";
import "./App.css";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chats" element={<Chat />} />
      </Routes>
    </div>
  );
}

export default App;
