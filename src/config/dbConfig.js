const mongoose = require("mongoose")
const serverConfig = require("./serverConfig")

const connectDB = async() => {
    try{
        if(serverConfig.DEV_ENV == "development"){
            mongoose.connect(serverConfig.ATLAS_URL)
            console.log("Database connected from development environment")
        }
    }
    catch(err){
        console.log("Database connection failed")
        console.log(err)
    }
}

module.exports = connectDB;