import { parentPort } from "worker_threads";

//simulasi perhitungan berat
let sum = 0;
for (let i = 0; i < 2e9; i++) sum += i;
parentPort.postMessage(sum);