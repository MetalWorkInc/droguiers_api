
// filepath: api-server/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use('/api/person_data', require('./routes/person_data'));

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}/api/person_data`);
});
