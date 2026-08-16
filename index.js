require('dotenv').config();
const express = require('express');
const cors = require('cors');

const pastryRoutes = require('./routes/pastryRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT;

const corsOptions = {
  origin: 'http://localhost:3000',
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

app.get('/', function (req, res) {
  res.send(process.env.APP_NAME);
});

app.get('/health', function (req, res) {
  res.json({ status: 'OK' });
});

app.use('/api/pastries', pastryRoutes);

app.use(errorHandler);

app.listen(PORT, function () {
  console.log('Running on port ' + PORT);
});