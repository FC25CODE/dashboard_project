require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI;
if (uri) {
  mongoose.connect(uri);
  mongoose.connection.once('open', () => {
    console.log('MongoDB database connection established successfully');
  });
} else {
  console.log('No MONGODB_URI set — skipping database connection');
}

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
