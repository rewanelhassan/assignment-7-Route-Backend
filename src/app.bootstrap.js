import express from "express"
import { dbconnection } from "./DB/connection.js"
import "./modules/books/books.controllers.js"
import { bookRouter } from "./modules/books/books.controllers.js"

export const bootstrap= async ()=>{
    const app= express()
    await dbconnection()

    app.use(express.json())
    app.use("/collection",bookRouter)











    app.get("/",(req,res)=>{
        res.json("hello")
    })



      
    app.listen(8000,()=>{
        console.log("working on 8000")
    })

}