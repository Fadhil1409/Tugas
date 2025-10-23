import { sendRequest } from "./client.js";

sendRequest("/without-threads", "GET");
sendRequest("/ping", "GET");
sendRequest("/with-threads", "GET");
sendRequest("/ping", "GET");