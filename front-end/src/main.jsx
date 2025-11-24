import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { SocketProvider } from "./context/SocketProvider.jsx";
import { GameRoomProvider } from "./context/GameRoomProvider.jsx";

createRoot(document.getElementById("root")).render(
  
    <BrowserRouter>
      <SocketProvider>
        <GameRoomProvider>
          <App />
        </GameRoomProvider>
      </SocketProvider>
    </BrowserRouter>

);
