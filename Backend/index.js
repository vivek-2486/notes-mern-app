import express from 'express'
import mongoose from 'mongoose'
import conn from './db.js'
import Router from './routes/noteRoutes.js';
import cors from 'cors'

conn();

let app = express();
let port = process.env.PORT || 3000;
app.use(cors({
    origin: 'http://localhost:5173'
}))
app.use(express.json());
app.use("/api/notes" , Router);

app.get('/' ,(req,res) => {
    res.json({"name" : "hola"})
})

app.listen(port, () => console.log("Server is listeninng at ",port));