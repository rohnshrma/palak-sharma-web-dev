// http://localhost:3000/about
//protocol + computer + door + path

import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Namaste from Node!");
});

server.listen(3000, () => {
  console.log("Server started in port : ", 3000);
});
