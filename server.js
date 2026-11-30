const http = require("http");
const os = require("os");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("node-demo ok " + os.userInfo().username + " " + os.hostname() + "\n");
}).listen(port);
