// http://localhost:3000/about
//protocol + computer + door + path

import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req.method);
  console.log(req.url);
  console.log(req.headers["user-agent"]);

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(`<h1>Hello!</h1>
    <p>You asked for <b>${req.url}</b> using <b>${req.method}</b></p>`);
});

server.listen(3000, () => {
  console.log("Server started in port : ", 3000);
});
