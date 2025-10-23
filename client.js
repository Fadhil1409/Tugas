import http from "http";

export function sendRequest(path, method, postData) {
  const options = {
    hostname: "localhost",
    port: 3000,
    path: path,
    method: method,
  };

  if (method === "POST" || method === "PUT" || method === "DELETE") {
    options.headers = {
      "Content-Type": "application/json",
      "Content-Length": postData ? Buffer.byteLength(postData) : 0,
    };
  }

  const req = http.request(options, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      console.log("Response dari server:", data);
    });
  });

  req.on("error", (error) => {
    console.error("Error:", error.message);
  });

  if (postData) {
    req.write(postData);
  }

  req.end();
}