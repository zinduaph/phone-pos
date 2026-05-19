import express from 'express';
import "dotenv/config";
import cors from 'cors';
import multer from 'multer';
import connectDB from './config/mongoDB.js';
import connectCloudinary from './config/cloudinary.js';
import emailRoutes from './routes/emailRoutes.js';
import userRoutes from './routes/userRoutes.js';
import productRoute from './routes/productRoutes.js';
import saleRoute from './routes/saleRoutes.js';

const app = express();
 
const PORT = process.env.PORT || 9000;

// Initialize cloudinary
connectCloudinary();

// Multer configuration
const upload = multer({ storage: multer.memoryStorage() });

app.use(express.json());
app.use(cors());
app.use(upload.single('imageFile'));


app.use('/api/email', emailRoutes);
app.use('/api/user', userRoutes);
app.use('/api/product', productRoute);
app.use('/api/sale',saleRoute);

app.use('/', (req, res) => {
  res.send('hello from backend');
});

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

start();
