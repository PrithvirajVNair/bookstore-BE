// import mongoos

const mongoos = require("mongoose")

const connectionString = process.env.DATABASE

mongoos.connect(connectionString).then(()=>{
    console.log("MongoDB Connected Successfully!");
    }).catch((err)=>{
        console.log("MongoDB Connection Error");
        console.log(err);
    })