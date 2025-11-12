import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    _id:{type : string, required:true},
    name:{type : string, required:true},
    email:{type : string, required:true, unique:true},
    ImageUrl:{type : string, required:true},
    CArtItems:{type : object, default:{}},
},{minimize:false })

const User = mongoose.model.user || mongoose.model('user', userSchema)

export default User