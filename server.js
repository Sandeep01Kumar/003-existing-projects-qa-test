// HTTP service that answers two greeting paths, each with status 200, a bare
// text/plain Content-Type and a literal body ending in a newline:
//   GET /             "Hello, World!\n" (14 bytes)
//   GET /good-evening "Good evening\n"  (13 bytes)
// Any other method or path gets Express's default handling, its 404 included.
const http = require('http');
const express = require('express');

const hostname = '127.0.0.1';
const port = 3000;

const HELLO_WORLD = 'Hello, World!\n';
const GOOD_EVENING = 'Good evening\n';

// setHeader keeps the value bare: res.type() and res.send() append
// "; charset=utf-8", which would break the header contract.
const sendText = (res, body) =>
  res.status(200).setHeader('Content-Type', 'text/plain').end(body);

const app = express();

app.get('/', (req, res) => sendText(res, HELLO_WORLD));
app.get('/good-evening', (req, res) => sendText(res, GOOD_EVENING));

// Express is mounted on the existing http listener, which keeps the hardcoded
// 127.0.0.1:3000 bind and the readiness line below.
const server = http.createServer(app);

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
