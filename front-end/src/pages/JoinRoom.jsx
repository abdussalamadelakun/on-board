import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSocket } from "../context/SocketProvider";
import { useGameRoom } from "../context/GameRoomProvider";

// const socket = io("http://localhost:8008");
// const id = socket.id;

const JoinRoom = () => {
  const socket = useSocket();
  const { gameRoomID } = useParams();
  const { gameRoom, gameRoomUpdater } = useGameRoom();
  console.log(gameRoomID);
  // gameRoomUpdater(gameRoomID);
  const navigate = useNavigate();
  useEffect(() => {
    // const socket = io("http://localhost:8008");
    // socket.on("connect", () => {
    //   const id = socket.id;
    //   console.log(id);
    gameRoomUpdater(gameRoomID);
    // socket.emit("join-room", gameRoomID).then(() => {
    //   navigate("/game-room");
    // });

    socket.emit("join-room", gameRoomID);
    navigate("/game-room");
    // if (!socket) return;
    // let hasJoined = false;

    // if (!hasJoined) {
    //   socket.emit("join-room", gameRoomID);
    //   navigate("/game-room");
    //   hasJoined = true;
    // }
    // });
  }, []);
  return <div>JoinRoom</div>;
};

export default JoinRoom;
