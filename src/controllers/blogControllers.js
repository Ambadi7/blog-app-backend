import slugify from "slugify";
import Blog from "../models/blogSchema.js";
import mongoose from "mongoose";
import fs from "fs"

export const createBlog = async(req,res) => {
    try{
        //destructre the items
        const {title,userName,description,category} = req.fields
        const {coverImage} = req.files

        //validation
        if(!title ||!userName || !description || !category){
            return res.status(400).json({
                success : false,
                message : "please fill blog name or description or category"
            })
        }
        //photo validation
        if(!coverImage && coverImage.size > 1000000){
            return res.status(400).json({
                success : false,
                message : "Photo is requird and should not exceed 1Mb"
            })
        }

        const blog = new Blog({...req.fields,slug:slugify(title)})

        if(coverImage) {
            blog.coverImage.data = fs.readFileSync(coverImage.path)
            blog.coverImage.contentType =coverImage.type
        }

        await blog.save()
        res.status(201).json({
            success : true,
            message : "New Blog has been Created Successfully",
            blog,
        })

    }
    catch(error){
        console.log(error)
        res.status(500).json({
            success : false,
            message : `Error in blog creation ${error}`,
            error
        })
    }
}

//get all blogs
export const getAllBlogs = async (req,res) =>{
    try{
        const blogs = await Blog.find({}).select("-coverImage")


        res.status(200).json({
            success : true,
            message : "Successfully fetch all blogs",
            blogs
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            success : false ,
            message : `Error in get all blogs ${error}`,
            error
        })
    }
}

//fetch photo
export const blogphoto = async (req,res) =>{
    try{
        const blog = await Blog.findById(req.params.id).select("coverImage")

        if(blog.coverImage.data){
            res.set("Content-type",blog.coverImage.contentType)
            return res.status(200).send(blog.coverImage.data)
        }
    }catch(error){
        console.log(error)
        res.status(500).json({
            success : false,
            message : `Error in fetching photo ${error}`,
            error
        })
    }
}

//get single blog
export const getSingleBlog = async (req,res) =>{
    try{
        //destructuring another method
        const blog = await Blog.findOne({slug :req.params.slug}).select("-coverImage").populate("userName")

        res.status(200).json({
            success : true,
            message : `Successfully fetch the single collection`,
            blog
        })

    }catch(error){
        console.log(error)
        res.status(500).json({
            success : false ,
            message : `Error in fetching single blog ${error}`,
            error
        })
    }
}

//updateblog
export const updateBlog = async (req,res) =>{
    try{
        const {title,description,category} = req.fields
        const {coverImage} = req.files

        //fields validation
        if(!title || !description || !category ){
            return res.status(400).json({
                success : false ,
                message : "fIll all the fields"
            })
        }

        
        //photo validation
        if(!coverImage && coverImage.size>1000000){
            res.status(400).json({
                success : false,
                message : "photo is required and should be less than 1MB"
            })
        }

        //update
        const blog = await Blog.findOneAndUpdate(
            req.params.slug,
            {...req.fields,slug:slugify(title)},
            {new:true}
        )

        //update photo
        if(coverImage){
            blog.coverImage.data = fs.readFileSync(coverImage.path);
            blog.coverImage.contentType = coverImage.type
        }

        await blog.save()
        res.status(201).json({
            success : true,
            message : "blog updated Successfully",
            blog
        })

    }catch(error){
        console.log(error)
        res.status(500).json({
            success : false ,
            message :`Error in update blog ${error}`,
            error
        })
    }
}

//delete blog
export const deleteBlog = async (req,res) => {
    try{

        const alreadyDeleteBlog = await Blog.findById(req.params.id).select("-coverImage")

        if(!alreadyDeleteBlog){
            return res.status(200).json({
                success : false,
                message : "NO blog found"
            })
        }

        await Blog.findByIdAndDelete(req.params.id).select("-coverImage")


        res.status(200).json({
            success : true,
            message : "blog has been deleted successfully"
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            success : false,
            message :`Error in delete blog ${error}`,
            error
        })
    }
}

// Get blogs of logged-in user







