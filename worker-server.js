import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { Worker } from "worker_threads";

export function heavyCalculation() {
  let sum = 0;
  for (let i = 0; i < 2e9; i++) sum += i;
  return sum;
}

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log(path.join(__dirname, "worker-task.js"));

app.get("/without-threads", (req, res) => {
  const start = Date.now();
  const result = heavyCalculation();
  const time = Date.now() - start;
  res.send(`Tanpa Threads: hasil=${result}, waktu=${time}ms`);
});

app.get("/with-threads", (req, res) => {
  const start = Date.now();
  const worker = new Worker(path.join(__dirname, "./worker-task.js"));
  worker.on("message", (result) => {
    const time = Date.now() - start;
    res.send(`Dengan Threads: hasil=${result}, waktu=${time}ms`);
  });
});

app.get("/ping", (req, res) => res.send("pong"));

app.listen(3000, () => console.log("Server dengan worker berjalan"));