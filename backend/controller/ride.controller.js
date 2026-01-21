const {createRide, confirmRide, startRide, endRide} = require("../service/ride.service");
const { validationResult } = require("express-validator");
const  {getFare} = require("../service/ride.service");
const { getAddressCoordinate, getcaptainsInRadius } = require("../service/map.services");
const {sendMessageToSocket} = require("../socket");
const rideModel = require("../models/ride.model");


module.exports.createRide = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { pickupLocation, destinationLocation, vehicleType } = req.body;

        // Validate the vehicle type
        const validVehicleTypes = ['auto', 'car', 'motorcycle'];
        if (!validVehicleTypes.includes(vehicleType)) {
            return res.status(400).json({ error: 'Invalid vehicle type. Valid types are: auto, car, motorcycle.' });
        }
        // Check if the user is authenticated
        if (!req.user || !req.user._id) {
            return res.status(401).json({ error: 'User not authenticated' });
        }

        // console.log(req.user._id);
        // console.log("pickup:", pickupLocation);
        // console.log("destination:", destinationLocation);
        // console.log("vehicleType:", vehicleType);
        if (!req.user || !pickupLocation || !destinationLocation || !vehicleType) {
            throw new Error('User, pickup location, destination location, and vehicle type are required.controller');
        }

        const ride = await createRide({ 
            userId: req.user._id, 
            pickupLocation, 
            destinationLocation, 
            vehicleType
         });
        // await ride.save();

         res.status(201).json({ message: "Ride created successfully", ride });

         const pickupCoordinates = await getAddressCoordinate(pickupLocation);
        //  const destinationCoordinates = await getAddressCoordinate(destinationLocation);
         console.log("pickupCoordinates:", pickupCoordinates);

         const captainInRadius = await getcaptainsInRadius(
            pickupCoordinates.latitude,
            pickupCoordinates.longitude,
            999999 // Radius in km
        );

        ride.otp= null;
        const rideWithUser = await rideModel.findById(ride._id).populate("userId");
        captainInRadius.map((captain) => {
            sendMessageToSocket("rideRequest", rideWithUser, captain.socketId);
        });
        console.log("captainInRadius:", captainInRadius);

    } catch (error) {
        console.error("Error creating ride:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports.getFare = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { pickupLocation, destinationLocation } = req.query;

        // Check if the user is authenticated
        if (!req.user || !req.user._id) {
            return res.status(401).json({ error: 'User not authenticated' });
        }

        // console.log("pickup:", pickupLocation);
        // console.log("destination:", destinationLocation);
        if ( !pickupLocation || !destinationLocation) {
            throw new Error('pickup location, and destination location are required.controller');
        }

        const fareDetails = await getFare(pickupLocation, destinationLocation);

        return res.status(200).json({ message: "Fare details retrieved successfully", fareDetails });
    } catch (error) {
        console.error("Error retrieving fare details:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports.confirmRide = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { rideId } = req.body;

        // Check if the captain is authenticated
        if (!req.captain || !req.captain._id) {
            return res.status(401).json({ error: 'Captain not authenticated' });
        }

        // console.log("rideId:", rideId);
        if (!rideId) {
            throw new Error('Ride ID is required.controller');
        }

        //const ride = await rideModel.findById(rideId);
        // if (!ride) {
        //     return res.status(404).json({ error: 'Ride not found' });
        // }

        // Update the ride with the captain's information
        // ride.captain = req.captain._id;
        // ride.status = 'accepted';
        // await ride.save();

        // Notify the user about the ride confirmation
        // sendMessageToSocket("rideConfirmed", { message: "Your ride has been confirmed by a captain.", ride }, ride.userId.socketId);

        const ride = await confirmRide({ rideId, captain: req.captain });
        if (!ride) {
            return res.status(404).json({ error: 'Ride not found or could not be confirmed' });
        }
        // Notify the user about the ride confirmation
        sendMessageToSocket("rideConfirmed", { message: "Your ride has been confirmed by a captain.", ride }, ride.userId.socketId);

        return res.status(200).json({ message: "Ride confirmed successfully", ride });
    } catch (error) {
        console.error("Error confirming ride:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports.startRide = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { rideId } = req.query;
        const { otp } = req.query;

       const ride = await startRide({ rideId, otp, captain: req.captain });
       if (!ride) {
           return res.status(404).json({ error: 'Ride not found or could not be started' });
       }

       // Notify the user about the ride start
       sendMessageToSocket("rideStarted", { message: "Your ride has started.", ride }, ride.userId.socketId);

       return res.status(200).json({ message: "Ride started successfully", ride });
   } catch (error) {
       console.error("Error starting ride:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports.endRide = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { rideId } = req.body;

        // Check if the captain is authenticated
        if (!req.captain || !req.captain._id) {
            return res.status(401).json({ error: 'Captain not authenticated' });
        }

        // console.log("rideId:", rideId);
        if (!rideId) {
            throw new Error('Ride ID is required.controller');
        }

        const ride = await endRide({ rideId, captain: req.captain });
        if (!ride) {
            return res.status(404).json({ error: 'Ride not found or could not be ended' });
        }

        // Notify the user about the ride completion
        sendMessageToSocket("rideEnded", { message: "Your ride has ended.", ride }, ride.userId.socketId);

        return res.status(200).json({ message: "Ride ended successfully", ride });
    } catch (error) {
        console.error("Error ending ride:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}