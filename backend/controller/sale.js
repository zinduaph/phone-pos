import { Sale } from "../model/saleModel.js";
import {transporter} from '../config/nodermiler.js'
import { getNgrokUrl } from "../utils/ngrok-config.js";
import axios from 'axios'



// Get M-Pesa Access Token
const getAccessToken = async () => {
    const consumerKey = process.env.SAFARICOM_CONSUMER_KEY;
    const consumerSecret = process.env.SAFARICOM_CONSUMER_SECRET;
    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
    
    try {
        const response = await axios.get(
            'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
            {
                headers: {
                    'Authorization': `Basic ${auth}`
                }
            }
        );
        return response.data.access_token;
    } catch (error) {
        console.error('Access Token Error:', error.response?.data || error.message);
        throw new Error('Failed to get M-Pesa access token');
    }
};

// Format phone number to M-Pesa format (254XXXXXXXXX)
const formatPhoneNumber = (phone) => {
    let formatted = phone.replace(/[\s\-+]/g, '');
    if (formatted.startsWith('0')) {
        formatted = '254' + formatted.substring(1);
    }
    if (!formatted.startsWith('254')) {
        formatted = '254' + formatted;
    }
    return formatted;
};

// create a sale recipt 
const sendSaleReceipt = async (email, sale) => {
   try {
     const mailOptions = ({
        from:process.env.SENDER_EMAIL,
        to:sale.email,
        subject: 'payment receipt',
        text: `Dear customer, your payment for ${sale.productName} has been received successfully. Your M-Pesa receipt number is ${sale.mpesaReceipt}. Thank you for shopping with us!`
     })

     await transporter.sendMail(mailOptions)
      return true;
   } catch (error) {
    console.error('Error sending OTP email:', error)
        return { success: false, error: error.message }
   }
}

// this route is for creating a product sale transaction and 
// updating the stock quantity of the product accordingly
export const sellProduct = async (req,res) => {
    const {productName, price, quantity, email, phoneNumber} = req.body 
   // const {productId} = req.params

    try {
        if(!quantity || !price || !productName || !email || !phoneNumber) {

           return res.json({message: 'ALL fields are required'})
        }

        /* const product = await Product.findOne({productName,price, productId})
           if(!product) {
            return res.json({message: 'product not found'})
           }*/

        
        // Format phone number to M-Pesa format
        const formattedPhone = formatPhoneNumber(phoneNumber);

        // This is where the sale transaction if created and the stock quantity is updated
             const sale = await Sale.create({
                productName,
                price,
                quantity,
                email,
                phoneNumber: formattedPhone,
                paymentStatus: 'pending'

             })     
 
              // Get m=pesa access token
              const accessToken = await getAccessToken();

              // prepare M-pesa STK push
        const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
        const shortCode = process.env.BUSINESS_SHORT_CODE;
        const passkey = process.env.PASS_KEY;
        const password = Buffer.from(shortCode + passkey + timestamp).toString('base64')

        // building the callback URL using ngrok for local testing
         const ngorkUrl = getNgrokUrl();
         if (ngorkUrl) {
            console.log('Using ngrok URL for callback:', ngorkUrl);
         }
         const callBackPath = `/api/sale/mpesaCallback`
         const callbackUrl = `${'https://anya-nonstable-jared.ngrok-free.dev'}${callBackPath}`

        const stkPushRequest = {
            BusinessShortCode: shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: "CustomerPayBillOnline",
            Amount: Math.round(price), // Round to nearest integer
            PartyA: formattedPhone,
            PartyB: shortCode,
            PhoneNumber: formattedPhone,
            CallBackURL: callbackUrl,
            AccountReference: `phone-${sale._id}`,
            TransactionDesc: `Payment for ${productName}`
        };

        console.log('STK Push Request:', JSON.stringify(stkPushRequest, null, 2));

        // Send STK Push to M-Pesa
        const response = await axios.post(
            'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
            stkPushRequest,
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('STK Push Response:', JSON.stringify(response.data, null, 2));

        if (response.data.ResponseCode === '0') {
            // update sal record with transactionId
            sale.transactionId = response.data.CheckoutRequestID;
            await sale.save();

            
               return res.json({
   success: true,
   message: 'STK Push initiated successfully',
   checkoutRequestId: response.data.CheckoutRequestID
})

    
        } else {
            // if m-pesa returns an error, update the sale record to failed
            sale.paymentStatus = 'failed';
            await sale.save();
            return res.json({message: 'payment initiation falied'})
        }


    } catch (error) {
        console.error('Payment Error:', error.response?.data || error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Payment processing failed. Please try again.' 
        });
    }
}

// This API is mpesa callback url to confirm the payment status and update the sale record accordingly

export const mpesaCallback = async (req, res) => {
   try {
    const callbackData = req.body;
     console.log('mpesa callback:', JSON.stringify(callbackData,null,2))

     
     const stkCallback = callbackData.Body?.stkCallback || {};
     const checkoutRequestId = callbackData.Body?.stkCallback?.CheckoutRequestID;
     const resultCode = callbackData.Body.ResultCode;

     // find the sale record by transactionId
     const sale = await Sale.findOne({transactionId: checkoutRequestId});
     if(!sale) {
        console.error('Sale record not found for transactionId:', checkoutRequestId)
        return res.json({message: 'sale record not found'})
     }

     if(resultCode === 0) {
        // update the sale record to completed and save the mpesa receipt number
        const mpesaReceipt = callbackData.Body.MpesaReceiptNumber;
        sale.paymentStatus = 'completed';
        sale.mpesaReceipt = mpesaReceipt;
        await sale.save();
        return res.json({message: 'payment confirmed successfully'})
     }

     // send sale reciept to the customer via email using nodemailer
     await sendSaleReceipt(sale.email, sale);

       return res.json({message:'transaction successful '})


   } catch (error) {
    console.error('M-Pesa Callback Error:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Callback processing failed. Please try again.' 
    });
   }
}

// function for getting all sales records 
export const getAllSales = async (req,res) => {
    try {
        const sales = await Sale.find({}).sort({createdAt: -1});
        return res.json({sales})
    } catch (error) {
        console.error('Error fetching sales:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch sales.' 
        });
    }
}

// function for getting the most sold products
export const getMostSoldProducts = async (req,res) => {
    try {
        const mostSoldProducts = await Sale.aggregate([
            {
                $group:{
                    _id: '$productName',
                    totalSold: {$sum: '$stock'}
                }
            },
            {
                $sort: {totalSold: -1}
            }
        ])
        return res.json({mostSoldProducts})
    } catch (error) {
        console.error('Error fetching most sold products:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch most sold products.' 
        });
    }
}

// function for getting the total revenue generated from sales
export const getTotalRevenue = async (req,res) => {
    try {
        const totalRevenue = await Sale.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: {$sum: {$multiply: ['$price', '$stock']}}
                }
            }
        ])
        return res.json({totalRevenue: totalRevenue[0]?.totalRevenue || 0})
    } catch (error) {
        console.error('Error fetching total revenue:', error.message);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch total revenue.' 
        });
    }
}
    
