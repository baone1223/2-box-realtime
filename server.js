const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// lưu nội dung 2 ô
let data = {
  box1: "",
  box2: ""
};

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Có người vào");

  // gửi dữ liệu hiện tại cho người mới
  socket.emit("update", data);

  // khi có người sửa
  socket.on("edit", (newData) => {
    data = newData;
    socket.broadcast.emit("update", data); // gửi cho người khác
  });
});

server.listen(3000, () => {
  console.log("Server chạy tại http://localhost:3000");
});