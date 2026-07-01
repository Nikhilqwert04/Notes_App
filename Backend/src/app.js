const express = require('express')
const app = express()
const multer = require("multer")
const cors = require("cors")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")


app.use(express.json())
app.use(cors())

const upload = multer({storage:multer.memoryStorage()})


app.post('/create-post',upload.single("image"),async (req,res)=>{
    const result =await  uploadFile(req.file.buffer);
    console.log(result)

    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption
    })

    return res.status(201).json({
        message:"pOST CREATED sUCCESFULLY",post
    })
})

app.get('/posts',async(req,res)=>{
    const post = await postModel.find()

    return res.status(200).json({
        message:"All Post Fetched",post
    })
})
module.exports=app