const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('your_mongodb_connection_string_here')
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.log(err));

// User Profile Schema
const profileSchema = new mongoose.Schema({
    name: String,
    education: String,
    skills: [String],
    results: Object
});

const Profile = mongoose.model('Profile', profileSchema);

// API Route
app.get('/api/profile', async (req, res) => {
    const profile = await Profile.findOne();
    res.json(profile);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));