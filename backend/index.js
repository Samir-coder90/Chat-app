const express = require("express")
const dotenv = require("dotenv")
dotenv.config()
const app = express()
console.log(process.env.DB_URL)

app.listen(3000,()=>console.log("server is up and running on port 3k"))