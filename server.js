const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public
app.use(express.static(path.join(__dirname, 'public')));

app.get('/studentform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'studentform.html'));
});

app.post('/submit', (req, res) => {
  const { name, age, class: className } = req.body;
  console.log('Received submission:', { name, age, class: className });
  res.json({ success: true, data: { name, age, class: className } });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
