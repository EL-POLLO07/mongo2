import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import express from "express"
import { test } from "./backend/controllers/empleados.controller.js";
dotenv.config();
mongoose.connect(process.env.urlbd)
.then(()=>{
    console.log("funciona la base de datos")
})
.catch((error)=>{
    console.log("algo salio mal", error )

})
const app= express();
app.use(cors())
app.listen(4000, ()=>{
    console.log("escuchandose con madre viejillo")
})

test();


//app.js guarda las importacioness base de datos y servidor 