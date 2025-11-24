import React, { useEffect } from "react";
import styles from "./Home.module.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSocket } from "../context/SocketProvider";
import { useGameRoom } from "../context/GameRoomProvider";

// const handleClick = () => {
//   useEffect(() => {
//     fetch("http://localhost:8008", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ player_id: "abdus-Salam" }),
//     });
//   });
// };

// fetch always succeeds

const Home = () => {
  const navigate = useNavigate();
  // const [gameRoom, gameRoomUpdater] = useState();
  const socket = useSocket();
  const { gameRoom, gameRoomUpdater } = useGameRoom();

  const handleClick = async () => {
    const response = await fetch("http://localhost:8008/create-room");
    const data = await response.text();
    gameRoomUpdater(data);
    console.log(gameRoom);
    socket.emit("join-room", data);
    navigate("/game-room");

    // fetch("http://localhost:8008/create-room")
    //   .then((res) => {
    //     return res.text();
    //   })
    //   .then((data) => {
    //     gameRoomUpdater(data);
    //     console.log(gameRoom);
    //     // socket.on("connect", () => {
    //     //   socket.emit("join-room", data);
    //     // });
    //     socket.emit("join-room", data);
    //     // socket.emit("join-room", gameRoom);
    //   });

    // navigate("/game-room");
  };

  return (
    <section className={`${styles.home}`}>
      <div className="container">
        <h1 className={`${styles["hero-header"]}`}>Get on board</h1>
        <p className={`${styles["hero-text"]} margin-bottom-500`}>
          It's not just a game, it's a battle of wits.
          <br /> Outsmart your opponents and claim victory with On-Board.
        </p>
        {/* <Link to="/game-room">Create Room</Link> */}
        <button onClick={handleClick}>Create Room</button>
      </div>
    </section>
  );
};

export default Home;
