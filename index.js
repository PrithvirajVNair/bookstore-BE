//import .env file
require("dotenv").config()

//or

//const db = require("dotenv")
//db.config()

//import express library
const express = require("express")

//import cors
const cors = require("cors")

// import route
const route = require("./routes/routes")

//import DB File
require('./dBConnection')

// import middleware
// const appMiddleware = require("./middleware/appMiddleware")

//create the server - express()
const bookstoreServer = express()

//server using cors - express()
bookstoreServer.use(cors())
bookstoreServer.use(express.json()) //parse json - middleware
// bookstoreServer.use(appMiddleware)
bookstoreServer.use(route)
// exports the uploads folder from server
bookstoreServer.use('/upload',express.static("./uploads"))

//create port
PORT = 4000 || process.env.PORT

bookstoreServer.listen(PORT, ()=>{
    console.log(`Server Running is ${PORT}`);    
})

// used to check if there is any error in server.
bookstoreServer.get('/',(req,res)=>{
    //if the following h1 tag is not shown, then there is error
    res.status(200).send("<h1>Bookstore Server Started!!!</h1>")
})