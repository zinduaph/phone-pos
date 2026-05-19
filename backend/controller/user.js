import { User } from "../model/userModel.js";
import {transporter} from '../config/nodermiler.js'
import jwt from 'jsonwebtoken'
import{ Resend} from 'resend'




export const sendToken = (userId) => {
    return jwt.sign({userId}, process.env.JWT_SECRET)
}

// generate otp
const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

const sendOtpEmail = async (otp, email) => {
    try {
        

        const mailOptions = ({
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Your verification code',
            text: `Your verification code is ${otp}`,
        })

         await transporter.sendMail(mailOptions)
         return true;
    } catch (error) {
        console.error('Error sending OTP email:', error)
        return { success: false, error: error.message }
    }
}
 export const Register = async (req,res) => {
    const {firstName, lastName, email, phone, companyName, numberOfEmployees, industry} = req.body

    try {
        if(!firstName || !lastName || !email || !phone || !companyName){
            return res.json({message: 'All fields are required'})
        }

        // check If user already exists 
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.json({message: 'user already exists'})
        }

        const user = await User.create({
            firstName,
            lastName,
            email,
            phone,
            companyName,
            numberOfEmployees,
            industry
        })
        
        const otp = generateOtp()


       const emailSent = await sendOtpEmail(otp,email)

       if (!emailSent) {
   return res.json({
      success:false,
      message:'Failed to send OTP'
   })
}
         return res.json({message : 'enter the verification code sent to your email'})
         
        
          
    } catch (error) {
        return res.json({message: 'An error occurred'})
    }
}





// API for verifying the otp
export const verifyOtp = async (req,res) => {
    const{otp} = req.body
    try {
        const user = await User.findOne({email})
        if(!user){
            return res.json({message: 'user not found'})
        }

            if (user.otp !== otp) {
                return res.json({ message: 'Invalid otp code' })
            }

            user.otp = ''
        await user.save()
        const token = await sendToken(user._id)
        return res.json({message: 'registration successful', token})

    } catch (error) {
        return res.json({message: 'An error occurred'})
    }
}

 export const login = async (req,res) => {
    const {email, lastName} = req.body
    try {
        if (!email || !lastName) {
            return res.json({message: 'All fields are required'})
        }
        const user = await User.findOne({email, lastName})
        if(!user){
            return res.json({message: 'user not found'})
        }
           const token = await sendToken(user._id)
           return res.json({message: 'login successful', token})


    } catch (error) {
        return res.json({message: 'An error occurred'})
    }
}

export const adminLogin = async (req,res) => {
    const {email, password} = req.body
    try {
        if(!email || !password) {
            return res.json({message: 'All fields are required'})
        }
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email+password, process.env.JWT_SECRET)

            return res.json({ success: true, message: 'Admin login successful', token })
        } else {
            return res.json({ success: false, message: 'Invalid admin credentials' })
        }
    } catch (error) {
        return res.json({message:'An error occurred during admin login'})
        
    }
}

// 