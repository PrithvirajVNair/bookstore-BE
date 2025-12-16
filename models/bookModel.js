// import mongoose
const mongoose = require("mongoose")

//create schemaa
const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    author:{
        type:String,
        require:true
    },
    noofpages:{
        type:Number,
        require:true
    },
    imageURL:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    },
    dPrice:{
        type:Number,
        require:true
    },
    Abstract:{
        type:String,
        require:true
    },
    publisher:{
        type:String,
        require:true
    },
    language:{
        type:String,
        require:true
    },
    isbn:{
        type:String,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    uploadedImg:{
        type:Array,
        require:true
    },
    status:{
        type:String,
        default:"pending"
    },
    userMail:{
        type:String,
        require:true
    },
    brought:{
        type:String,
        default:""
    },
})

const books = mongoose.model("books",bookSchema)
module.exports = books