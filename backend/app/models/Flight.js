
const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema(
    {
        destination: {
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

        airline: {
            type: String,
            required: true,
            trim: true
        },

        originalPrice: {
            type: Number,
            required: true,
            min: 0
        },

        offerPrice: {
            type: Number,
            required: true,
            min: 0
        },
  
        discount: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
},

description: {
    type: String,
    default: ''
},

offerStartDate: {
    type: Date
},

offerEndDate: {
    type: Date
},

        departureDate: {
            type: Date
        },

        returnDate: {
            type: Date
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

module.exports = mongoose.model('Flight', flightSchema);
