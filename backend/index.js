const express = require("express")
const dotenv = require("dotenv")
const User = require("./models/user.model")
const main = require("./lib/db")
const {clerkMiddleware} = require("@clerk/express")
const clerkWebhook = require("./webhooks/clerk.webhooks")
const cors = require("cors")
const path = require("path")
const job = require("./lib/cron")
dotenv.config()



const app = express()

app.use("/api/webhooks/clerk",express.raw({type:"application/json"}),clerkWebhook)


app.use("/api/webhooks/clerk",express.raw({type:"application/json"}),clerkWebhook)

app.use(clerkMiddleware())
app.use(express.json());
app.use(cors())
//it is important to not parse the datat from webhooks eevent data
app.use(express.static(path.join(__dirname,"../frontend/dist")))
if(process.env.NODE_ENV === "production"){
    app.get("/{*splat}",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
    })
}


console.log(process.env.DB_URL)
app.get("/health",(req,res)=>{
    res.send("hi")
})



main()

app.listen(3000,()=>console.log("server is up and running on port 3k"))

if(process.env.NODE_ENV ==="production"){
    job.start()
}
