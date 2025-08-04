const express = require("express")
const serverConfig = require("./config/serverConfig")
const connectDB = require("./config/dbConfig")

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/", (req, res) => {
    return res.status(200).json({
        sucess:true,
        message : "Ping is up"
    })
})

connectDB()
.then(async() => {
    app.listen(serverConfig.PORT, () => {
        console.log("Server is running sucessfull on port ", serverConfig.PORT)
    })
})