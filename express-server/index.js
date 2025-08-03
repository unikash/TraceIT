const express = require('express');

const { sequelize, connectDB } = require('./db/database');    //import

require("dotenv").config(); //importing dotenv

const app = express();
const PORT = process.env.PORT;
const cors = require('cors');

app.use(express.json()); //add this
app.use('/uploads', express.static('uploads'));                    

app.use(cors({
    credentials: true,
    origin: 'http://localhost:5173'
}));

app.get('/', (req, res) => {
    res.send('Welcome to the Home Page');
});

app.get('/contact', (req, res) => {
    res.send('Contact us at contact@example.com');
});

app.get('/about', (req, res) => {
    res.send('Welcome to the About Page'),
    res.json({ name: 'Express Server'});
});

// app.use((req, res) => {
//     res.status(404).send('404 - Page Not Found');
// });

// const app = epress


// app.use('/api/userproduct', require('./product/userProduct'));

// for test
app.use("/api/test", require('./route/testRoute'));
app.use('/api/evidence', require('./route/evidenceRoute'));

const startServer = async () => {
    await connectDB();
    await sequelize.sync();
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();