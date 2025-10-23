// import express from "express";
// const app = express();

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Halo dari Server!");
// });

// app.post("/task", (req, res) => {
//   const { title, description } = req.body;
//   if (!title || !description) {
//     res.send("Kolom harus diisi!");
//   }
//   res.send(
//     `anda berhasil membuat tugas dengan judul ${title} dan deskripsi ${description}`
//   );
// });

// app.listen(3000, () => console.log("Server berjalan di http://localhost:3000"));

import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });
console.log("WebSocket server running on ws://localhost:8080");

wss.on("connection", (ws) => {
  console.log("Node connected");

  ws.on("message", (msg) => {
    // Broadcast pesan ke semua client lain
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === client.OPEN) {
        client.send(msg.toString());
      }
    });
  });
});
