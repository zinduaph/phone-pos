import mogoose from "mongoose";

const userSchema = new mogoose.Schema({
    firstName: { type: String, required: true},
    lastName: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    phone: {type: Number, required: true},
    companyName: {type: String, required: true},
    numberOfEmployees: {type: Number, default: 0},
    industry: {type: String, default: ''},
    otp: {type:String, default: ''},
    

})
export const User = mogoose.model('User', userSchema)