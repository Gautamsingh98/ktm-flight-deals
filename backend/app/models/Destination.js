
const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
    {
        city: {
            type: String,
            required: true,
            trim: true
        },

        country: {
            type: String,
            required: true,
            trim: true
        },

        airportCode: {
            type: String,
            required: true,
            uppercase: true,
            trim: true
        },

        description: {
            type: String,
            default: ''
        },

        image: {
            type: String,
            default: ''
        },

        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
