import { Product } from "../model/productModel.js";
import {transporter} from '../config/nodermiler.js'
import { v2 as cloudinary } from "cloudinary"



export const addProducts = async (req,res) => {
    const {productName, price, stock, } = req.body
    const imageFile = req.file

    try {

        if(!productName || !price || !stock ) {
            return res.json({success: false, message: 'All fields are required'})
        }
         // handle image upload to cloudinary
          if(!imageFile){
            return res.json({success: false, message: 'product image is required'})
          }
          
          // Upload buffer to cloudinary
          const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: 'phone-pos/products' },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );
            stream.end(imageFile.buffer);
          });

          const product = await Product.create({
             productName,
            price,
            stock,
            imageFile: result.secure_url,
            
          })
          return res.json({success: true, message: "products added successfully"})
          
    } catch (error) {
        console.error('Error in addProducts:', error);
        return res.json({success: false, message: error.message || 'An error occurred'})
    }
}




// get products by userId 
export const getProductsByUserId = async (req, res) => {
    const { userId } = req.params;

    try {
        const products = await Product.find({ userId });
        return res.json({ products });
    } catch (error) {
        return res.json({ message: 'An error occurred' });
    }
};

// Get all products
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        return res.json({ success: true, products });
    } catch (error) {
        console.error('Error fetching all products:', error);
        return res.json({ success: false, message: 'An error occurred while fetching products' });
    }
};

// Delete product
export const deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.json({ success: false, message: 'Product not found' });
        }
        
        // Optionally delete image from cloudinary
        if (product.imageFile) {
            try {
                const publicId = product.imageFile.split('/').pop().split('.')[0];
                await cloudinary.uploader.destroy(`phone-pos/products/${publicId}`);
            } catch (cloudinaryError) {
                console.error('Error deleting from cloudinary:', cloudinaryError);
            }
        }
        
        return res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        return res.json({ success: false, message: 'An error occurred while deleting the product' });
    }
};