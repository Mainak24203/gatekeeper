const mongoose=require('mongoose');
module.exports=mongoose.model('Visitor',new mongoose.Schema({name:{type:String,required:true},phone:{type:String,required:true},email:String,company:String,idType:String,idNumber:String},{timestamps:true}));
