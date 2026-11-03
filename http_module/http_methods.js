const http = require('http');
const fs = require('fs');
const data = fs.readFileSync('config.json', 'utf8');

fs.readFile('config.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading config.json:', err);
        return;
    }
    console.log(data);
});
const server = http.createServer((req, res) => {
    res.writeHead(200,{
        'contentType': 'text/plain',
        'customHeader': 'Hello ECE'
    })

    if(req.url === '/'){
        req.end("Welcome to Home Page")
    }

    else if(req.url === '/config'){
        res.end(JSON.stringify(data));
    }

    res.end("Welcome")
})

server.listen(3000,"127.0.0.1", () => {

})

/*The fundamental difference is that JSON.stringify() converts a JavaScript object into a JSON string, 
while JSON.parse() does the exact opposite by converting a JSON string back into a JavaScript object. 
They are complementary tools used to serialize and deserialize data for storage or transmission.*/