const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    budget: {
        type: Number,
        required: true,
        min: 5,
    },
    color: {
        type: String,
        required: true,
        match: [
            /^#[0-9a-fA-F]{6}$/,
            'Please fill a valid 6-digit hexadecimal value' // Optional error message
        ]
    }

}, { collection: 'budget' })

module.exports = mongoose.model('budget', budgetSchema);