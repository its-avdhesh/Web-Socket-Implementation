const http = require("http");
const app = require("./src/app");

const { Server } = require("socket.io");


require('dotenv').config();
const server = http.createServer(app);

const io = new Server(server);

io.on("connection", (socket) => {
    console.log("a user connected", socket.id);
    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id);
    })
})

server.listen(process.env.PORT, () => {
  console.log(`Server started on ${process.env.PORT}`);
});