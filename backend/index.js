const express = require('express');
const app = express();
const port = 3000;

// middleware (optional)
app.use(express.json());

// default route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
