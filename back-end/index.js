const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
const GameRoom = require("./models/GameRoom");
const allCards = require("./utils/allCards");
const app = express();
const PORT = 8008;
const TEST_ROOM = "test room";

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/create-room", async (req, res) => {
  await GameRoom.deleteMany({ gameRoomID: TEST_ROOM });
  await GameRoom.insertOne({ gameRoomID: TEST_ROOM });
  res.send(TEST_ROOM);
});

app.get("/assigned-cards", async (req, res) => {
  const playerID = req.query.player_id;
  const roomID = req.query.room_id;
  const gameRoom = await GameRoom.findOne({ gameRoomID: roomID });
  console.log(gameRoom.gameRoomID);
  const players = gameRoom.players;
  let assignedCards = [];
  for (let i = 0; i < players.length; i++) {
    if (players[i].id == playerID) {
      assignedCards = players[i].assignedCards;
    }
  }
  res.send(assignedCards);
});

app.get("/players", async (req, res) => {
  const roomID = req.query.room_id;
  const gameRoom = await GameRoom.findOne({ gameRoomID: roomID });
  const players = gameRoom.players;
  let formattedPlayers = [];
  for (let i = 0; i < players.length; i++) {
    formattedPlayers.push(players[i].id);
  }
  console.log(formattedPlayers);
  res.send(formattedPlayers);
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User Connected");
  console.log(socket.id);

  socket.on("join-room", async (customRoom) => {
    socket.join(customRoom);
    await GameRoom.updateOne(
      { gameRoomID: customRoom },
      { $push: { players: { id: socket.id, turn: false, assignedCards: [] } } }
    );

    console.log(`${customRoom} joined by ${socket.id}`);
  });

  socket.on("room-joined", (customRoom) => {
    io.to(customRoom).emit("room-joined");
  });

  socket.on("start-game", async (customRoom) => {
    const gameRoom = await GameRoom.findOne({ gameRoomID: customRoom });
    const shuffled = allCards.sort(() => {
      return Math.random() - 0.5;
    });
    console.log(shuffled);
    const cardsPerPlayer = 4;

    gameRoom.players.forEach((player, i) => {
      player.assignedCards = shuffled.slice(
        i * cardsPerPlayer,
        (i + 1) * cardsPerPlayer
      );
    });
    await gameRoom.save();
    io.to(customRoom).emit("game-started");
  });
});
// // let gameRoom = require("./gameRooms");
// let gameRooms = {
//   1: null,
// };

// app.post("/game-room", (req, res) => {
//   const { player_id } = req.body;
//   console.log(player_id);
//   let size = Object.keys(gameRooms).length;
//   let game_id = size + 1;
//   gameRooms[game_id] = { players: [player_id] };
//   console.log(gameRooms);
//   res.json(gameRooms[game_id]);
// });

mongoose
  .connect(
    "mongodb+srv://drudgestuffs_db_user:MIJIsJx4ujH5vzu7@on-board-cluster.cu2gxjk.mongodb.net/?appName=on-board-cluster"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    server.listen(PORT, () => {
      console.log(`app listening at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

// server.listen(PORT, () => {
//   console.log(`app listening at http://localhost:${PORT}`);
// });
