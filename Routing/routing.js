const http = require('http');
const fs = require('fs');


const homepage = fs.readFileSync('home.html', 'utf8');
const server = http.createServer((req, res) => {
    console.log('Request received');
    //console.log(req.url);
    //res.end('Hello from Server');
    
  
    if (req.url === '/') {
        res.end(homepage.replace("{{title}}", "Home Page"));
    }

    else if (req.url === '/about') {
        
        res.end("about page");
    }
    else if (req.url === '/contact') {
        res.end('Contact Page');
    }
    else{
        res.end('404 Page Not Found');
    }
   });

   server.listen(3000, "127.0.0.1", () => {
        console.log('Server is running at http://127.0.0.1:3000/');
   });