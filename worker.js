import WebSocket from "ws";
import { parentPort } from "worker_threads";

let lamportClock = 0;
const ws = new WebSocket("ws://localhost:8080");

function incrementClock(received) {
  lamportClock = Math.max(lamportClock, received) + 1;
}

ws.on("open", () => {
  setInterval(() => {
    lamportClock++;
    ws.send(JSON.stringify({ clock: lamportClock }));
    parentPort.postMessage(`Send clock: ${lamportClock}`);
  }, 2000);
});

ws.on("message", (data) => {
  const { clock } = JSON.parse(data);
  incrementClock(clock);
  parentPort.postMessage(`Receive clock: ${lamportClock}`);
});
