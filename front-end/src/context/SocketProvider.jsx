import { createContext, useContext, useEffect, useMemo } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext();
// const socket = io("http://localhost:8008");

export const SocketProvider = ({ children }) => {
  const socket = io("http://localhost:8008");
  // const socket = useMemo(() => {
  //   io("http://localhost:8008");
  // }, []);

  // useEffect(() => {
  //   // console.log("Socket Connected:", socket.id);
  //   return () => {
  //     socket.disconnect();
  //     console.log("Socket Disconnected");
  //   };
  // }, [socket]);

  return (
    <SocketContext.Provider value={socket}> {children}</SocketContext.Provider>
  );
};

export const useSocket = () => {
  return useContext(SocketContext);
};
