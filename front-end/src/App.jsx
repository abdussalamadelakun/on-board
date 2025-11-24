import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import GameRoom from "./pages/GameRoom.jsx";
import JoinRoom from "./pages/JoinRoom.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game-room" element={<GameRoom />} />
      <Route path="/join-room/:gameRoomID" element={<JoinRoom />} />
    </Routes>
  );
};

export default App;
