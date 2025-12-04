const express = require('express');
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req.body

const Task = require('./models/Task');
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Welcome to my Task Management Application');
});

const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks', taskRoutes)

app.listen(PORT, () => {
    console.log('listening on port 3000');
});