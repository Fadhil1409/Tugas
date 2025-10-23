import { sendRequest } from "./client.js";

sendRequest("/", "GET");
sendRequest(
  "/task",
  "POST",
  JSON.stringify({
    title: "Belajar Node.js",
    description: "Mempelajari dasar-dasar Node.js",
  })
);