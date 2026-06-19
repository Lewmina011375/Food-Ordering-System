import Order from '../models/Order.js';
import User from '../models/User.js';
import Food from '../models/Food.js';
import Payment from '../models/Payment.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    // 1. Total Revenue (from paid orders)
    const paidOrders = await Order.find({ paymentStatus: 'paid' });
    const totalRevenue = paidOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    // 2. Count of total orders
    const totalOrders = await Order.countDocuments();

    // 3. Count of foods
    const totalFoods = await Food.countDocuments();

    // 4. Count of customer users
    const totalCustomers = await User.countDocuments({ role: 'customer' });

    // 5. Recent orders
    const recentOrders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // 6. Recent Payments
    const recentPayments = await Payment.find({})
      .populate({
        path: 'order',
        populate: { path: 'user', select: 'name' }
      })
      .sort({ createdAt: -1 })
      .limit(5);

    // 7. Order Status breakdown
    const pendingOrders = await Order.countDocuments({ status: 'pending' });
    const preparingOrders = await Order.countDocuments({ status: 'preparing' });
    const dispatchedOrders = await Order.countDocuments({ status: 'dispatched' });
    const deliveredOrders = await Order.countDocuments({ status: 'delivered' });
    const cancelledOrders = await Order.countDocuments({ status: 'cancelled' });

    res.json({
      totalRevenue,
      totalOrders,
      totalFoods,
      totalCustomers,
      recentOrders,
      recentPayments,
      statusBreakdown: {
        pending: pendingOrders,
        preparing: preparingOrders,
        dispatched: dispatchedOrders,
        delivered: deliveredOrders,
        cancelled: cancelledOrders
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all customers list
// @route   GET /api/admin/customers
// @access  Private/Admin
const getCustomersList = async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getDashboardStats, getCustomersList };
