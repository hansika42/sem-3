import http from "http";

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html",
    "X-Custom-Header": "Node-HTTP-Server"
  });
  res.write("<h1>Hello World</h1>");
  res.write("<p>Welcome to my Node.js HTTP server</p>");
  res.end();
});

server.listen(8000, () => {
  console.log("Server is running at http://localhost:8000");
});