const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            name: String,
            price: Number,
            quantity: Number
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { type: String, default: 'Pending' }, // Pending, Completed
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);