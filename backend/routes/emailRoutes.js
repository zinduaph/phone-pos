import express from 'express';
import { sendBulkEmail, sendPersonalizedEmail } from '../controller/email.js';

const router = express.Router();

router.post('/bulk', sendBulkEmail);
router.post('/personalized', sendPersonalizedEmail);

export default router;
