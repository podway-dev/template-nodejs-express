const express = require('express');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Podway!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
