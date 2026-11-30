const mongoose = require('mongoose');



async function main() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
  console.log("db connected sucessfully") 
    }catch(err){
        console.log("db not connected bro",err)
    }
}
module.exports = main