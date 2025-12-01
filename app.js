const express = require("express")
const mysql = require("mysql2")
const app = express()
const db  = require("./utils/db");
const models = require("./models/index")
const path  = require("path")
const signup  = require("./routes/signup")
const login  = require("./routes/login")
app.use(express.static("./public"))
app.use("/log",login)
app.use("/sign",signup)
app.get("/signup",(req,res)=>{
    res.sendFile(path.join(__dirname, "views", "signup.html"))
    })
app.get("/login",(req,res)=>{
        res.sendFile(path.join(__dirname, "views", "login.html"))
    })

async function checkking()
{
    try {
        const connection = await db.sync({force:true})
        console.log("synced successfully")
        app.listen(2000,()=>{
        console.log("database is linked")
})
    } catch (error) {
        console.log(`some error happend ${error}`)
    }
}checkking()
