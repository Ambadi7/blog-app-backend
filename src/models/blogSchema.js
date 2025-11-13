import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title : {
        type : String,
        required : [true ,"Blog Name is Required"],
        trim : true,
        maxLength : [15,"blog Name should not exceed 15 chars"]
    },
    slug : {
        type : String,
        lowercase : true
    },
    userName: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    description : {
        type : String,
        required : [true,"blog description is required"],
        trim : true,
        maxlength:[100,"description should not exceed 100 char"]
    },
    coverImage : {
        data : Buffer,
        contentType : String
    },
    category : {
        type : String,
        required : true
    }
},{
    timestamps:true
})

export default mongoose.models.Blog || mongoose.model("Blog",blogSchema)