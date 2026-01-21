const { sign } = require('jsonwebtoken');
const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    captain: { type: mongoose.Schema.Types.ObjectId, ref: 'Captain' },
    pickupLocation: { type: String, required: true },
    destinationLocation: { type: String, required: true },
    fare: { type: Number, required: true },
    status: { type: String, enum: ['pending','accepted', 'in-progress', 'cancel', 'completed'], default: 'pending' },
    distance:{type: Number},
    duration:{type: Number},
    paymentId: { type: String },
    orderId: { type: String },
    signature: { type: String },
    otp: { type: String,
        select: false,
        required: true,
     }
});

const rideModel = mongoose.model('Ride', rideSchema);

module.exports = rideModel;
