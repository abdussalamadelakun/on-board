const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
  id: String,
  turn: Boolean,
  assignedCards: [String],
});

const gameRoomSchema = new mongoose.Schema({
  gameRoomID: String,
  players: [playerSchema],
  market: [String],
  initial: String,
});

module.exports = mongoose.model("GameRoom", gameRoomSchema);
