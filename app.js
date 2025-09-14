import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import userRoute from './Routes/userRoutes.js';
import bricksRoute from './Routes/bricksRoutes.js';
import cors from 'cors';

const app = express();

// Middleware setup
app.use(cors());
app.use(bodyParser.json());
dotenv.config();
const port = process.env.PORT || 5000;


const mongoURL = process.env.monogurl;


mongoose.connect(mongoURL).then(() => {
    console.log("connected to db");
    app.listen(port, () => {
        console.log(`server is running on port ${port}`);
    })
}).catch((err) => {
    console.log(err);
});

app.use('/api/user', userRoute);
app.use('/api/bricks', bricksRoute);