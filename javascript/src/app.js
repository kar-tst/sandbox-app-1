const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: `Hello, ${_.capitalize('world')}` });
});

module.exports = app;
