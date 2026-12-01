const express = require("express")
const dotenv = require("dotenv")
const User = require("./models/user.model")
const main = require("./lib/db")
const {clerkMiddleware} = require("@clerk/express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
dotenv.config()


const app = express()
const publicDir = path.join(process.cwd(),"public")




app.use(clerkMiddleware())
app.use(express.json());
app.use(cors())


console.log(process.env.DB_URL)

if(fs.existsSync(publicDir)){
    app.use(express.static(publicDir))

    app.get("/{*any}",(req,res,next)=>{
        res.sendFile(path.json(publicDir,"index.html"),(err)=>next(err))
        
    })
}



main()

app.listen(3000,()=>console.log("server is up and running on port 3k"))
