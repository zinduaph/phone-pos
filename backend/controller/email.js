import { User } from '../model/userModel.js';
import { transporter } from '../config/nodermiler.js';

const buildHtmlBody = (body, user) => {
  const greeting = user?.firstName
    ? `Hello ${user.firstName} ${user.lastName},`
    : 'Hello,';

  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <p>${greeting}</p>
      <div>${body.replace(/\n/g, '<br/>')}</div>
      <p>Best regards,<br/>Your team</p>
    </div>
  `;
};

export const sendBulkEmail = async (req, res) => {
  try {
    const { subject, body } = req.body;

    if (!subject || !body) {
      return res.status(400).json({ message: 'Subject and body are required.' });
    }

    const customers = await User.find({});
    if (!customers.length) {
      return res.status(404).json({ message: 'No customers found.' });
    }

    const sendPromises = customers.map((customer) => {
      return transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: customer.email,
        subject,
        text: body,
        html: buildHtmlBody(body, customer),
      });
    });

    const results = await Promise.allSettled(sendPromises);
    const successCount = results.filter((result) => result.status === 'fulfilled').length;
    const failedCount = results.length - successCount;

    return res.json({
      message: 'Bulk email process completed.',
      sent: successCount,
      failed: failedCount,
    });
  } catch (error) {
    console.error('sendBulkEmail error:', error);
    return res.status(500).json({ message: 'Unable to send bulk email.' });
  }
};

export const sendPersonalizedEmail = async (req, res) => {
  try {
    const { customerId, email, subject, body } = req.body;

    if (!subject || !body) {
      return res.status(400).json({ message: 'Subject and body are required.' });
    }

    const filter = customerId ? { _id: customerId } : { email };
    if (!filter._id && !filter.email) {
      return res.status(400).json({ message: 'customerId or email is required.' });
    }

    const customer = await User.findOne(filter);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found.' });
    }

    const personalizedBody = `Hello ${customer.firstName || 'Customer'},\n\n${body}`;

    await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: customer.email,
      subject,
      text: personalizedBody,
      html: buildHtmlBody(body, customer),
    });

    return res.json({ message: 'Personalized email sent successfully.' });
  } catch (error) {
    console.error('sendPersonalizedEmail error:', error);
    return res.status(500).json({ message: 'Unable to send personalized email.' });
  }
};
