import express from 'express'
import mongoose from 'mongoose'
import conn from './db.js'
import notesRouter from './routes/noteRoutes.js';
import userRouter from './routes/userRoutes.js'
import cors from 'cors'
import dotenv from 'dotenv';
dotenv.config();

conn();

let app = express();
let port = process.env.PORT || 3000;
let accessSite = process.env.VITE_CLIENT_URL || 'http://localhost:5173'

app.use(cors({
    origin: accessSite
}))

app.use(express.json());

app.use("/api/notes" , notesRouter);

app.use("/api/user",userRouter);

app.listen(port, () => console.log("Server is listeninng at ",port));