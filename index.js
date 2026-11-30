const http = require("node:http");
const fs = require("node:fs");

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  const { url } = req;
  res.writeHead(200, { "Content-Type": "text/html" });
  console.log(url);
  if (url == "/about") {
    fs.readFile("./about.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.end(data);
    });
  } else if (url == "/contact-me") {
    fs.readFile("./contact-me.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }

      res.end(data);
    });
  } else if (url == "/") {
    fs.readFile("./index.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }

      res.end(data);
    });
  } else {
    fs.readFile("./404.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }

      res.end(data);
    });
  }
});

server.listen(8080);
