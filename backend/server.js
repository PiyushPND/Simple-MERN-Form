const mongoose=require('mongoose');
const express=require('express');
const bcrypt=require('bcrypt');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/userdatabase')
.then(()=>{console.log('MongoDB connected');})
.catch((err)=>{console.log(err);});
const userSchema=new mongoose.Schema({   //key:value
                                         name:String,
                                         age:Number,
                                         password:String})
const User=mongoose.model('user',userSchema,'users');
app.post('/',async(req,res)=>{
    try
    {   const{name,age,password}=req.body;
        const hashedPassword=await bcrypt.hash(password,12);
        const user=await User.create({name,age,password:hashedPassword});
        res.status(201).json(user);
    }catch(error){res.status(400).json({error:error.message});}
});
app.listen(5000,()=>{console.log('Backend is running at http://localhost:5000');});