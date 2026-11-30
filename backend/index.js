const express = require("express")
const dotenv = require("dotenv")
const User = require("./models/user.model")
const main = require("./lib/db")
const {clerkMiddleware} = require("@clerk/express")
const cors = require("cors")
dotenv.config()


const app = express()
app.use(clerkMiddleware())
app.use(express.json());
app.use(cors())


console.log(process.env.DB_URL)
main()

app.listen(3000,()=>console.log("server is up and running on port 3k"))
