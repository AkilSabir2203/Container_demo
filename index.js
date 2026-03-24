import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT

app.get('/home', (req,res) => {
    res.json({
        message: "HEHE LOL",
        timestamp: Date.now()
    })
})

app.get('/info', (req,res) => {
    res.json({
        message: "This is info route"
    })
})

app.get('/about', (req, res) => {
    res.json({
        message: "This is about route"
    });
});

app.get('/hello', (req, res) => {
    res.json({
        message: "This is hello route"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port : ${PORT}`);
})