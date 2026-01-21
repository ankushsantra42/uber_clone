const { get } = require("http");
const rideModel = require("../models/ride.model");
const {getDistanceTime} = require("./map.services");
const bcrypt = require('bcrypt');
const crypto = require('crypto');


 async function getFare(pickupLocation, destinationLocation) {
    const distanceTime = await getDistanceTime(pickupLocation, destinationLocation);
    const distance = distanceTime.distance;
    const time = distanceTime.time;

    // Fare rates per km for different vehicle types
    const fareRates = {
        auto: 30,        // example: 30 currency units per km
        car: 50,         // example: 50 currency units per km
        motorcycle: 20    // example: 20 currency units per km
    };

    // Calculate fare for each vehicle type
    const fares = {
        auto: Math.round(distance * fareRates.auto),
        car: Math.round(distance * fareRates.car),
        motorcycle: Math.round(distance * fareRates.motorcycle)
    };

    return { distance, time, fares };
}

module.exports.getFare = getFare;

function getOtp(num) {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < num; i++) {
        const idx = crypto.randomInt(0, digits.length);
        otp += digits[idx];
    }
    return otp;
}

module.exports.createRide = async ({userId, pickupLocation, destinationLocation, vehicleType}) => {
    console.log("userId:", userId);
    console.log("pickup:", pickupLocation);
    console.log("destination:", destinationLocation);
    console.log("vehicleType:", vehicleType);

    if (!userId || !pickupLocation || !destinationLocation || !vehicleType) {
        throw new Error('User, pickup location, destination location, and vehicle type are required.');
    }

    const fareDetails = await getFare(pickupLocation, destinationLocation);
    const ride = await rideModel.create({
        userId,
        pickupLocation,
        destinationLocation,
        fare: fareDetails.fares[vehicleType],
        status: 'pending',
        distance: fareDetails.distance,
        duration: fareDetails.time,
        otp: getOtp(4),
    });

    return ride;

}

module.exports.confirmRide = async ({ rideId, captain }) => {
    if (!rideId) {
        throw new Error('Ride ID is required.');
    }

    await rideModel.findByIdAndUpdate(rideId, { status: 'accepted', captain: captain._id });

    const ride = await rideModel.findById(rideId).populate('userId').populate('captain').select("+otp");
    if (!ride) {
        throw new Error('Ride not found.');
    }

    // Here you can add logic to update the ride status, notify the user, etc.
    

    return ride;
};

module.exports.startRide = async ({ rideId, otp, captain }) => {
    if (!rideId || !otp) {
        throw new Error('Ride id and OTP are required');
    }

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('userId').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'accepted') {
        throw new Error('Ride not accepted');
    }

    if (ride.otp !== otp) {
        throw new Error('Invalid OTP');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'ongoing'
    })

    return ride;
}

module.exports.endRide = async ({ rideId, captain }) => {
    if (!rideId) {
        throw new Error('Ride ID is required');
    }

    const ride = await rideModel.findOne({
        _id: rideId,
        captain: captain._id
    }).populate('userId').populate('captain');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'ongoing') {
        throw new Error('Ride not ongoing');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'completed'
    });

    return ride;
}