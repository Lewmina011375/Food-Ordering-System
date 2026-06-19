import crypto from 'crypto';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js';

// Helper to calculate MD5 hash
const md5 = (string) => {
  return crypto.createHash('md5').update(string).digest('hex');
};

// @desc    Get PayHere checkout configuration for an order
// @route   GET /api/payments/config/:orderId
// @access  Private
const getPaymentConfig = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('user');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const merchantId = process.env.PAYHERE_MERCHANT_ID;
    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    // Use full order ID for PayHere
    const orderId = order._id.toString();
    const amount = order.totalAmount;
    const formattedAmount = Number(amount).toFixed(2);
    const currency = 'LKR';

    // Generate MD5 checkout hash according to PayHere documentation
    // Hash = MD5(merchant_id + order_id + amount + currency + MD5(merchant_secret).toUpperCase())
    const md5MerchantSecret = md5(merchantSecret).toUpperCase();
    const hashStr = merchantId + orderId + formattedAmount + currency + md5MerchantSecret;
    const hash = md5(hashStr).toUpperCase();

    console.log('PayHere Config Debug:', {
      merchantId,
      orderId,
      amount: formattedAmount,
      currency,
      md5MerchantSecret,
      hashStr,
      hash
    });

    // Prepare items description
    const itemsDescription = order.items.map(item => `${item.name} x${item.quantity}`).join(', ');

    // Prepare payment parameters
    const paymentConfig = {
      sandbox: true,
      merchant_id: merchantId,
      return_url: `${req.protocol}://${req.get('host')}/payment-success?order_id=${orderId}`,
      cancel_url: `${req.protocol}://${req.get('host')}/payment-cancel?order_id=${orderId}`,
      notify_url: `${req.protocol}://${req.get('host')}/api/payments/notify`,
      order_id: orderId,
      items: itemsDescription.substring(0, 255), // PayHere max items character length is 255
      amount: formattedAmount,
      currency: currency,
      first_name: order.user.name.split(' ')[0] || 'Customer',
      last_name: order.user.name.split(' ').slice(1).join(' ') || 'User',
      email: order.user.email,
      phone: order.deliveryAddress.phone,
      address: order.deliveryAddress.address,
      city: order.deliveryAddress.city,
      country: 'Sri Lanka',
      hash: hash,
    };

    res.json(paymentConfig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    PayHere server webhook notification callback
// @route   POST /api/payments/notify
// @access  Public
const handlePaymentNotification = async (req, res) => {
  const {
    merchant_id,
    order_id,
    payment_id,
    payhere_amount,
    payhere_currency,
    status_code,
    status_message,
    method,
    md5sig,
  } = req.body;

  try {
    console.log(`Received PayHere webhook notification: Order ${order_id}, Status: ${status_code}`);
    console.log('Webhook payload:', req.body);

    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    
    // Verify hash integrity
    // md5sig = uppercase(md5(merchant_id + order_id + payhere_amount + payhere_currency + status_code + uppercase(md5(merchant_secret))))
    const md5MerchantSecret = md5(merchantSecret).toUpperCase();
    const hashStr = merchant_id + order_id + payhere_amount + payhere_currency + status_code + md5MerchantSecret;
    const expectedSig = md5(hashStr).toUpperCase();

    console.log('Hash verification:', {
      received: md5sig,
      expected: expectedSig,
      match: md5sig === expectedSig
    });

    if (md5sig !== expectedSig) {
      console.error('Payment notification verification failed. Signatures do not match!');
      return res.status(400).send('MD5 verification failed');
    }

    // Try to find order by the short order_id first, then by full ID
    let order = await Order.findOne({ _id: { $regex: order_id + '$' } });
    if (!order) {
      order = await Order.findById(order_id);
    }
    
    if (!order) {
      console.error(`Order ${order_id} not found in database.`);
      return res.status(404).send('Order not found');
    }

    // status_code: 2 = success, 0 = pending, -1 = cancelled, -2 = failed, -3 = chargedback
    if (status_code === '2') {
      order.paymentStatus = 'paid';
      // Auto transition to preparing when paid
      order.status = 'preparing';
      await order.save();

      // Log or update Payment database record
      await Payment.findOneAndUpdate(
        { paymentId: payment_id },
        {
          order: order._id,
          paymentId: payment_id,
          amount: Number(payhere_amount),
          currency: payhere_currency,
          status: 'success',
          method: method || 'Credit Card',
          md5sig: md5sig,
        },
        { upsert: true, new: true }
      );

      console.log(`Payment successful and logged for Order ${order_id}`);
    } else {
      order.paymentStatus = 'failed';
      await order.save();

      await Payment.findOneAndUpdate(
        { paymentId: payment_id || `FAILED_${Date.now()}` },
        {
          order: order._id,
          paymentId: payment_id || `FAILED_${Date.now()}`,
          amount: Number(payhere_amount),
          currency: payhere_currency,
          status: 'failed',
          method: method || 'Unknown',
          md5sig: md5sig,
        },
        { upsert: true, new: true }
      );
      
      console.log(`Payment failed for Order ${order_id}. Status Message: ${status_message}`);
    }

    // Always respond with 200 to let PayHere know we received it
    res.status(200).send('OK');
  } catch (error) {
    console.error(`Error processing payment notification: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};

// @desc    Simulate successful payment for local testing
// @route   POST /api/payments/simulate-success/:orderId
// @access  Private
const simulatePaymentSuccess = async (req, res) => {
  const orderId = req.params.orderId;

  try {
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const merchantId = process.env.PAYHERE_MERCHANT_ID;
    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    const amountStr = Number(order.totalAmount).toFixed(2);
    const currency = 'LKR';
    const statusCode = '2'; // Success code
    const fakePaymentId = `MOCK_PAY_${Math.floor(100000 + Math.random() * 900000)}`;
    const method = 'VISA';

    // Calculate the valid signature for the webhook endpoint
    const md5MerchantSecret = md5(merchantSecret).toUpperCase();
    const hashStr = merchantId + orderId + amountStr + currency + statusCode + md5MerchantSecret;
    const md5sig = md5(hashStr).toUpperCase();

    // Call handlePaymentNotification internal logic or make a local HTTP POST request to test full webhook routing
    const mockReqBody = {
      merchant_id: merchantId,
      order_id: orderId,
      payment_id: fakePaymentId,
      payhere_amount: amountStr,
      payhere_currency: currency,
      status_code: statusCode,
      status_message: 'Mock payment success',
      method: method,
      md5sig: md5sig,
    };

    // We can directly invoke our local notify logic
    const mockRes = {
      status: (code) => {
        return {
          send: (msg) => {
            res.json({ message: 'Payment successfully simulated', status: code, body: msg, orderId });
          }
        };
      }
    };

    await handlePaymentNotification({ body: mockReqBody }, mockRes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all payments logged
// @route   GET /api/payments
// @access  Private/Admin
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({})
      .populate({
        path: 'order',
        populate: { path: 'user', select: 'name email' }
      })
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getPaymentConfig, handlePaymentNotification, simulatePaymentSuccess, getAllPayments };
