import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import passport from "passport"
import "./config/passport.js"
import editorRouter from "./routes/editor.routes.js"

const app=express()
app.use(express.json())
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","PUT","DELETE","PATCH"],
    credentials:true,
}))
app.use(passport.initialize())




//Routes 
app.use("/api/auth",authRouter);
app.use("/api/editor",editorRouter);


export default app