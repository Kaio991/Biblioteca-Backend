import "dotenv/config"
import express from "express";
import db from "./src/db/db.js";
import Administrador from "./src/controllers/adminControllers.js";
import Router from "./src/routes/routes.js";

const app = express();
app.use(express.json());

app.use(Router)


export default app;


const porta = process.env.porta || 3000
app.listen(porta,()=>{
    console.log("servidor online!");
});