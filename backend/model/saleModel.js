import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
    productName: { type: String, required: true},
    phoneNumber: {type: String, required:true},
    quantity: {type: Number, required: true},
    email : {type: String, required: true},
    price: {type: Number, required: true},
    transactionId: {type: String},
    mpesaReceipt: {type: String},
    paymentStatus: {type: String, enum: ['pending', 'completed', 'failed'], default: 'pending'},
    createdAt: {type: Date, default: Date.now}
})

export const Sale = mongoose.model('sale', saleSchema);