const express = require("express")
const dotenv = require("dotenv")
const User = require("./models/user.model")
const main = require("./lib/db")
const {clerkMiddleware} = require("@clerk/express")
const cors = require("cors")
const path = require("path")
dotenv.config()


const app = express()
const publicDir = path.join(process.cwd(),"public")




app.use(clerkMiddleware())
app.use(express.json());
app.use(cors())


console.log(process.env.DB_URL)

app.use(express.static(path.json(__dirname,"../frontend/dist")))
if(process.env.NODE_ENV === "production"){
    app.get("/{*splat}",(req,res)=>{
        res.sendFile(path.json(__dirname,"../frontend","dist","index.html"))
    })
}


main()

app.listen(3000,()=>console.log("server is up and running on port 3k"))
