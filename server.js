import app from "./src/app.js"
import colors from "colors"
import mongoose from "mongoose"
import config from "./src/config/config.js"


//DB coonection
(async(req,res)=>{
    try{
        await mongoose.connect(config.MONGODB_URL)
        console.log("Successfully connected to Mongo DB".bgBlack.blue)
    }catch(error){
        console.log(`Error in DB ${error}`.bgRed.white)
        res.status(500).json({
            success:false,
            message : "Error in DB",
            error,
        })
    }
})()

const PORT = config.PORT

app.listen(PORT , ()=>{
    console.log(`App is running at PORT :${PORT} successfully`.rainbow)
})