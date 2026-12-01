const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const wwwDir = path.join(__dirname, 'www');

const publicDir = path.join(__dirname, 'public');

app.use(express.static(wwwDir));
app.use(express.static(publicDir));

app.use((req, res) => {
  res.sendFile(path.join(wwwDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`NEXUS: The Infinite Realm server running at http://${HOST}:${PORT}`);
});
