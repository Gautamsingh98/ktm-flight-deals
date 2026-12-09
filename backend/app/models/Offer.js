
const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        destination: {
            type: String,
            required: true
        },

        discount: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        description: {
            type: String,
            default: ''
        },

        image: {
            type: String,
            default: ''
        },

        startDate: {
            type: Date
        },

        endDate: {
            type: Date
        },

        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Offer', offerSchema);
