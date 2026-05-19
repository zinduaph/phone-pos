import express from 'express';
import {sellProduct, mpesaCallback, getAllSales,getMostSoldProducts , getTotalRevenue} from '../controller/sale.js';

const saleRoute = express.Router();

saleRoute.post('/sell',sellProduct )
saleRoute.post('/mpesaCallback', mpesaCallback)
saleRoute.get('/getAllSales', getAllSales)
saleRoute.get('/getMostSoldProducts', getMostSoldProducts)
saleRoute.get('/getTotalRevenue', getTotalRevenue)
export default saleRoute;