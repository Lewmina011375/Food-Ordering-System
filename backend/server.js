import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import foodRoutes from './routes/foodRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

import Food from './models/Food.js';

// Load env vars
dotenv.config();

// ESM __dirname setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads directory if it does not exist
const uploadDir = path.join(__dirname, 'uploads', 'food-images');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Connect to MongoDB
connectDB().then(() => {
  // Seed initial food menu if DB is empty
  seedFoods();
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);

// Test API status
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', time: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Database Seeder
async function seedFoods() {
  try {
    const foodCount = await Food.countDocuments();
    if (foodCount > 0) {
      return; // Already has foods
    }

    console.log('Seeding initial food menu items...');

    const sampleFoods = [
      {
        name: 'Classic Margherita Pizza',
        description: 'Traditional pizza topped with fresh tomato sauce, creamy mozzarella cheese, and fresh basil leaves on a crispy, thin crust.',
        price: 1850.00,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Spicy Tandoori Chicken Pizza',
        description: 'Tender tandoori chicken pieces, red onion slices, jalapeños, and fresh cilantro over melted mozzarella and spicy sauce.',
        price: 2450.00,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Double Gourmet Beef Burger',
        description: 'Two flame-grilled beef patties, cheddar cheese slices, crisp lettuce, fresh tomato slices, pickles, and our signature burger sauce on a toasted brioche bun.',
        price: 1490.00,
        category: 'Burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Crispy Zinger Chicken Burger',
        description: 'Deep-fried spicy battered chicken breast fillet, creamy mayonnaise, and shredded iceberg lettuce in a sesame seed bun.',
        price: 1150.00,
        category: 'Burger',
        image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Chocolate Fudge Decadence Cake',
        description: 'Rich, moist chocolate sponge cake layered with premium chocolate fudge frosting and decorated with shaved dark chocolate curls.',
        price: 3600.00,
        category: 'Cake',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Creamy Carbonara Pasta',
        description: 'Fettuccine pasta tossed in a rich, creamy sauce made of parmesan cheese, eggs, and crispy bits of smoked bacon, topped with fresh cracked black pepper.',
        price: 1650.00,
        category: 'Pasta',
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Iced Hazelnut Macchiato',
        description: 'Chilled espresso combined with fresh milk, sweet hazelnut syrup, and finished with a dark, rich caramel drizzle.',
        price: 780.00,
        category: 'Beverage',
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      },
      {
        name: 'Strawberry Velvet Cheesecake',
        description: 'Smooth, creamy New York style cheesecake on a graham cracker crust, topped with fresh strawberries in sweet strawberry glaze.',
        price: 980.00,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=600',
        isAvailable: true,
      }
    ];

    await Food.insertMany(sampleFoods);
    console.log('Database successfully seeded with menu items.');
  } catch (error) {
    console.error('Failed to seed foods database:', error.message);
  }
}
