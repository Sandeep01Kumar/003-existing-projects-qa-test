const express = require('express');

const hostname = '127.0.0.1';
const port = 3000;

const app = express();

app.get('/good-evening', (req, res) => res.status(200).setHeader('Content-Type', 'text/plain').end('Good evening\n'));

app.use((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
});

app.listen(port, hostname, (err) => {
  if (err) throw err;
  console.log(`Server running at http://${hostname}:${port}/`);
});
