import express from 'express';
import { Register, adminLogin, login, verifyOtp } from '../controller/user.js';
const userRoutes = express.Router();

userRoutes.post('/Register', Register)
userRoutes.post('/login', login)
userRoutes.post('/admin',adminLogin)
userRoutes.post('/verifyOtp', verifyOtp)

export default userRoutes;