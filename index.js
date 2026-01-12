import express from "express";
import connectDB from "../backend/config/db.js";
import { Book } from "./models/book.js";
import cors from "cors"
import dotenv from "dotenv";

dotenv.config();
connectDB();
const app=express();
app.use(cors({
    origin:'',
    methods:['GET','POST','PUT','DELETE'],
}))
app.use(express.json());

app.post("/books",async(req,res)=>{
    const {title,author,publishyear}= req.body;
    try {
        if(!title|| !author|| !publishyear){
            return res.status(400).json({message:"Some fields are empty"});
        }
        const newBook={
            title:title,
            author:author,
            publishyear:publishyear
        }
        const book = await Book.create(newBook);
        return res.status(200).json(book);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Something went wrong"});
        
    }
    
});


app.get("/books",async(req,res)=>{
    try {
        const books= await Book.find({});
        return res.status(200).json(books);
    } catch (error) {
        console.log(error.message);
        
    }
})

app.get("/books/:id",async(req,res)=>{
    try {
        const book= await Book.findById(req.params.id);
        return res.status(200).json(book);
    } catch (error) {
        console.log(error.message);
        
    }
})

app.put("/books/:id",async(req,res)=>{
    const {title,author,publishyear}= req.body;
    try {
        if(!title|| !author|| !publishyear){
            return res.status(400).json({message:"Some fields are empty"});
        }

        const result= await Book.findByIdAndUpdate(req.params.id,req.body,{new:true});

        if(!result){
            res.status(404).json({message:"Book not found"});
        }
        res.status(200).json({error:false,message:"Book Updated successfully"})
    } catch (error) {
        res.status(500).json("Something went wrong")
    }
})

app.delete("/books/:id",async(req,res)=>{
    
    try {
        
        const result= await Book.findByIdAndDelete(req.params.id,req.body);
        if(!result){
            res.status(404).json({message:"Book not found"});
        }
        return res.status(200).json({message:"Book deleted"})
    } catch (error) {
        res.status(500).json("Something went wrong")
    }
})

const PORT=process.env.PORT||3000;
app.get("/",(req,res)=>{
    res.json("Hello")
})
app.listen(PORT,()=>{
    console.log(`server running at port ${PORT}`);
    
})