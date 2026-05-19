import express from 'express';
import { addProducts, getProductsByUserId, getAllProducts, deleteProduct } from '../controller/products.js';

const productRoute = express.Router();

productRoute.post('/add', addProducts)
productRoute.get('/getProductsByUserId/:userId', getProductsByUserId);
productRoute.get('/all', getAllProducts);
productRoute.delete('/:id', deleteProduct);

export default productRoute;
