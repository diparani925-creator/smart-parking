const express = require('express');
const mongoose = require('mongoose');
const parkingRoutes = require('./routes/parking');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/car_parking', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use('/api/parking', parkingRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});