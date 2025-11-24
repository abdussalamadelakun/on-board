import { useState, createContext, useContext } from "react";

const GameRoomContext = createContext();

export const GameRoomProvider = ({ children }) => {
  const [gameRoom, gameRoomUpdater] = useState(null);

  return (
    <GameRoomContext.Provider value={{ gameRoom, gameRoomUpdater }}>
      {children}
    </GameRoomContext.Provider>
  );
};

export const useGameRoom = () => {
  return useContext(GameRoomContext);
};
