require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Import Models
const User = require('./models/User');
const Item = require('./models/Item');
const Order = require('./models/Order');

const app = express();

// --- Middleware ---
app.use(express.json());
app.use(cors());

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/food_delivery')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// --- Middleware for Token Verification ---
const authMiddleware = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretKey');
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

// ================= ROUTES =================

// 1. Auth: Register
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({ username, email, password: hashedPassword });
        await user.save();

        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET || 'secretKey', { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 2. Auth: Login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET || 'secretKey', { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ token, username: user.username });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 3. Get Menu Items
app.get('/api/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 4. Seed Menu Items (Reset Database with New Items)
app.post('/api/items/seed', async (req, res) => {
    try {
        await Item.deleteMany({}); 

        const sampleItems = [
            { name: "Chicken Biryani", price: 12.99, category: "Indian", image: "https://placehold.co/300x200?text=Biryani" },
            { name: "Paneer Butter Masala", price: 10.99, category: "Indian", image: "https://placehold.co/300x200?text=Paneer" },
            { name: "Cheese Burger", price: 5.99, category: "Fast Food", image: "https://placehold.co/300x200?text=Burger" },
            { name: "Pepperoni Pizza", price: 14.99, category: "Fast Food", image: "https://placehold.co/300x200?text=Pizza" },
            { name: "Caesar Salad", price: 7.99, category: "Healthy", image: "https://placehold.co/300x200?text=Salad" },
            { name: "Chocolate Cake", price: 4.99, category: "Dessert", image: "https://placehold.co/300x200?text=Cake" },
            { name: "Masala Dosa", price: 6.99, category: "South Indian", image: "https://placehold.co/300x200?text=Dosa" },
            { name: "Ice Cream Sundae", price: 3.99, category: "Dessert", image: "https://placehold.co/300x200?text=Ice+Cream" }
        ];

        await Item.insertMany(sampleItems);
        res.json({ msg: "Database re-seeded with new menu items" });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// 5. Place Order
app.post('/api/orders', authMiddleware, async (req, res) => {
    try {
        const { items, totalAmount } = req.body;
        const newOrder = new Order({
            userId: req.user.id,
            items,
            totalAmount
        });
        const order = await newOrder.save();
        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 6. Get User Orders
app.get('/api/orders', authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 7. Delete One Order (User)
app.delete('/api/orders/:id', authMiddleware, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        if (order.userId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await Order.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Order removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 8. Admin: Clear ALL Orders (Temporary Route for Debugging)
app.delete('/api/admin/clear-orders', async (req, res) => {
    try {
        await Order.deleteMany({});
        res.json({ msg: "All orders have been deleted from the database" });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// --- Server Start ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));