const http = require('http');
const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
const data = fs.readFileSync(htmlPath, 'utf8');

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/html',
    'custom-header': 'Hello ECE'
  });

  res.end(data);
});

server.listen(3001, () => {
  console.log('Server running at http://localhost:3001');
});