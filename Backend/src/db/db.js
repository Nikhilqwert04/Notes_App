const mongoose = require("mongoose")

async function connectdb() {
    await mongoose.connect(process.env.MONGOOSE_KEY)
    console.log(connectdb)
}

module.exports= connectdb    
