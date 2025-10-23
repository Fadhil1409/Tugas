import { Worker } from "worker_threads";

for (let i = 0; i < 3; i++) {
  const w = new Worker("./worker.js");
  w.on("message", (msg) => console.log(`Worker ${i}: ${msg}`));
}
