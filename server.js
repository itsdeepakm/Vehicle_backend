const express=require("express");
const app=express();
port ="4000"
const cors=require("cors");
const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const User=require("./UserSchema");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect("mongodb+srv://deepaklewiskumar19:pythonjs1962@cluster0.p959xj8.mongodb.net/Vehile")
.then(()=>console.log("MongoDb connected"))
.catch((err)=>console.log(err))

app.post("/register",async(req,res)=>{
    try{
    const {name,phone,email,password,confirmpassword,role}=req.body;
    if(!name|| !phone|| !email||!password||!confirmpassword||!role){
        res.status(400).json({message:"all field required"})
    }
    const phoneExists = await User.findOne({ phone });
    const emailExists = await User.findOne({ email });
   if(phoneExists||emailExists){
    return res.status(400).json({
        errors:{
            phone:phoneExists?"phone already exists":undefined,
           email:emailExists?"email already exists":undefined 
        }
    })
   }
   const salt=await bcrypt.genSalt(10);
   const hashedpassword=await bcrypt.hash(password,salt);
   const hashedconfirmpassword=await bcrypt.hash(confirmpassword,salt);
  const user=new User({
    name,
    phone,
    email,
    password:hashedpassword,
    confirmpassword:hashedconfirmpassword,
    role
  });
  await user.save();
  res.status(201).json({message:"User created",user})
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

app.listen(port,()=>{
    console.log(`server running port ${port}`)
})















