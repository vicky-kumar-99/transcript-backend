const Transcript = require("./models/Transcript.js");

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    
    socket.on("final-text", async (text) => {
      try {
        console.log("FINAL:", text);

        if (!text || !text.trim()) {
          console.log("No text to save");
          return;
        }

        await Transcript.create({
          sessionId: socket.id,
          text: text.trim(),
          createdAt: new Date(),
        });

        console.log("Transcript saved to DB");
        socket.emit("saved-text", "Transcript saved successfully");
      } catch (err) {
        console.error("DB Save Error:", err.message);
      }
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
}

module.exports = socketHandler;