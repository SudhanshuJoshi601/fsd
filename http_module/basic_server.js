const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  //console.log('Hello World');
  //const order = {
  //orderId: 123,
  //des: "Delhi",
  //source: "Ghaziabad",
  //username: "John Doe"
  }
  console.log(order);
  fs.readFile(htmlPath, utf8, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      return res.end("Error loading index.html");
    }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  //res.end(JSON.stringify(order));
  //const index = require('./index.html');
  res.end(data);
});
});
server.listen(3001, '127.0.0.1', () => {
  console.log('Server is running....');
});