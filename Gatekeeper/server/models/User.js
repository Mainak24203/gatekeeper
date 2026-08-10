const mongoose=require('mongoose');
module.exports=mongoose.model('User',new mongoose.Schema({name:{type:String,required:true},email:{type:String,unique:true,lowercase:true},password:{type:String,required:true},role:{type:String,enum:['admin','security','employee'],default:'employee'},department:{type:String,default:'General'},phone:String},{timestamps:true}));
