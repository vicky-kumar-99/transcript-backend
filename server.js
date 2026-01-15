require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./db.js");
const socketHandler = require("./socket.js");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

connectDB();
socketHandler(io);

let finalTranscript = "";

io.on("connection", (socket) => {
  console.log("Client connected");

  socket.on("partial-text", (text) => {
    console.log("LIVE:", text);
    finalTranscript = text;
  });

  socket.on("final-text", (text) => {
    console.log("FINAL:", text);
    

    socket.emit("final-text", "Saved Successfully");
  });

  socket.on("disconnect", () => {
    console.log("Disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on 5000");
});