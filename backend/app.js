const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Connect MongoDB
mongoose.connect('mongodb://mongo:27017/mydb')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const Data = mongoose.model('Data', { name: String });

// Route
app.get('/', (req, res) => {
    res.send("Backend Running");
});

app.get('/data', async (req, res) => {
    let data = await Data.find();
    res.json(data);
});

app.get('/add', async (req, res) => {
    await Data.create({ name: "Hello from DB" });
    res.send("Data Added");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
