import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import router from './routes/userRoutes.js';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(cors());

app.use('/api/users', router);

app.get('/', (req, res) => {
    res.json({ message: 'Server is running!' });
});

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log("DB connected successfully.");
        app.listen(PORT, () => {
            console.log(`Server running on:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });