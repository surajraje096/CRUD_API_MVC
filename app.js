const express= require('express');
const userRoutes = require('./routes/userRoutes');
const bodyParser = require("body-parser");

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.use('/user', userRoutes);

app.listen(port, () => {
    console.log(`Server is running on ${port} http://localhost:${port}`);
});
// To run the server, use the command: node app.js      
