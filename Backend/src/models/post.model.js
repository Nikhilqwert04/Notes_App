const mongoose = require("mongoose")

const postSechma =  new mongoose.Schema({
    image: String,
    caption: String
})

const postModel = mongoose.model("post",postSechma)

module.exports=postModel