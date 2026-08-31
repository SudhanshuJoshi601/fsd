const fs = require('fs');
fs.writeFileSync("notes.txt", "HelloNode.js");

fs.readFileSync("notes.txt")
console.log('read data: ${data}')

fs.appendFileSync("notes.txt", )

fs.rmSync("notes.txt")
