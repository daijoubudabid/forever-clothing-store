import cors from "cors";
import "dotenv/config";
import express from "express";

// App config
const app = express();
const port = process.env.PORT || 4000;

// Middlewares
app.use(express.json());
app.use(cors());
