import "dotenv/config"; // sabse pehli import
import { createServer } from "http";
import { Server } from "socket.io";
import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
import { setupCollab } from "./src/collab/collab.js";

const PORT = process.env.PORT || 3000;
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

setupCollab(io);

// Koi bhoola hua error poore server ko na girae
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

await connectToDB();

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});