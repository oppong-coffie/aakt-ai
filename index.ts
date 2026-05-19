import express from 'express';
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Welcome to AAkTech AI Services!');
});

app.listen(port, () => {
  console.log(`AAkTech AI Services listening on port ${port}`);
});