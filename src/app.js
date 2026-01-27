import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();

//Global Middleware
app.use(cors());
app.use(express.json());

//Health check routes
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Backend is running"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`)
})