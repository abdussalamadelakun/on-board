import { useState, useEffect } from "react";
import io from "socket.io-client";
import styles from "./GameRoom.module.css";
import { useSocket } from "../context/SocketProvider";
import { useGameRoom } from "../context/GameRoomProvider";

const GameRoom = () => {
  const [cards, cardsUpdater] = useState([]);
  const socket = useSocket();
  const { gameRoom, gameRoomUpdater } = useGameRoom();
  console.log(gameRoom);
  const [players, playersUpdater] = useState([]);
  // const [gameRoomID, gameRoomIDUpdater] = useState(null);

  // const handleClick = () => {
  //   const socket = io("http://localhost:8008");
  //   const id = socket.id;
  //   fetch("http://localhost:8008/create-room")
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error(`HTTP error! status: ${response.status}`);
  //       }
  //       return response.text();
  //     })
  //     .then((data) => {
  //       console.log(data);
  //       gameRoomIDUpdater(data);
  //       console.log(gameRoomID);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching data:", error);
  //     });
  //   socket.emit("join-room", gameRoomID);
  // };
  useEffect(() => {
    socket.emit("room-joined", gameRoom);
  }, []);

  useEffect(() => {
    socket.on("game-started", () => {
      fetch(
        `http://localhost:8008/assigned-cards?room_id=${gameRoom}&player_id=${socket.id}`
      )
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          cardsUpdater(data);
          console.log(data);
          console.log(typeof data);
        });
    });
    return () => socket.off("game-started");
  });

  useEffect(() => {
    socket.on("room-joined", () => {
      fetch(`http://localhost:8008/players?room_id=${gameRoom}`)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          playersUpdater(data);
          console.log(data);
        });
    });
  }, [socket]);

  const handleClick = () => {
    socket.emit("start-game", gameRoom);
  };

  return (
    <section className="game-room">
      <header className="header margin-bottom-500">
        <div className="container">
          <nav className="nav">
            <ul className={`${styles["nav-list"]}`}>
              <li className="nav-item fw-bold">Game Room</li>
              {/* <li className="nav-item">
                <button onClick={handleClick}>Create Room</button>
              </li> */}
              <li className="nav-item">
                {gameRoom} &nbsp;
                <button onClick={handleClick}>start game</button>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <section className="players">
        <div className="container">
          <ul className="players">
            {players.map((player, index) => {
              return <li key={index}>{player}</li>;
            })}
          </ul>
        </div>
      </section>
      <section className={`${styles["general-view"]} margin-bottom-500`}>
        <div className={`${styles["grid"]} container`}>
          <div className={`${styles["market"]} ${styles["card"]}`}>
            <img src="/SVG-cards/A♠.svg" alt="market image" />
          </div>
          <div className={`${styles["card-on-board"]} ${styles["card"]}`}>
            <img src="/SVG-cards/A♠.svg" alt="card on board" />
          </div>
        </div>
      </section>

      <section className={`${styles["personal-view"]}`}>
        <div className="container">
          <div className={`${styles["alloted-cards"]} ${styles["card"]}`}>
            {/* <img src="/SVG-cards/2_of_spades.svg" alt="card on board" />
            <img src="/SVG-cards/2_of_spades.svg" alt="card on board" />
            <img src="/SVG-cards/2_of_spades.svg" alt="card on board" />
            <img src="/SVG-cards/2_of_spades.svg" alt="card on board" /> */}
            {cards.map((value, index, array) => {
              return <img src={`/SVG-cards/${value}.svg`} alt="card" />;
            })}
          </div>
        </div>
      </section>
    </section>
  );
};

export default GameRoom;
