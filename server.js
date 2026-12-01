const http = require('http');
const express = require('express');

const hostname = '127.0.0.1';
const port = 3000;

const HELLO_WORLD = 'Hello, World!\n';
const GOOD_EVENING = 'Good evening\n';

const sendText = (res, body) =>
  res.status(200).setHeader('Content-Type', 'text/plain').end(body);

const app = express();

app.get('/', (req, res) => sendText(res, HELLO_WORLD));
app.get('/good-evening', (req, res) => sendText(res, GOOD_EVENING));

// /status is answered in the raw http listener so it uses only Node's built-in http.
const server = http.createServer((req, res) =>
  req.method === 'GET' && req.url === '/status'
    ? res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"status":"ok"}')
    : app(req, res));

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
