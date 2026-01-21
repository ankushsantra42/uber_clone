const express = require("express");
const router = express.Router();
const {body, query} = require("express-validator");
const {createRide, getFare, confirmRide, startRide, endRide} = require("../controller/ride.controller");
const {authUser, authCaptain} = require("../middleware/auth.middleware");

router.post("/create", 
    authUser,    
    body("pickupLocation").notEmpty().withMessage("Pickup location is required"),
    body("destinationLocation").notEmpty().withMessage("Destination location is required"),
    body("vehicleType").notEmpty().withMessage("Vehicle type is required"),
    body("vehicleType").isIn(['auto', 'car', 'motorcycle']).withMessage("Invalid vehicle type. Valid types are: auto, car, motorcycle."),
    createRide
)

router.get("/get-Fare", 
    authUser,
    query("pickupLocation").notEmpty().withMessage("Pickup location is required"),
    query("destinationLocation").notEmpty().withMessage("Destination location is required"),
    getFare
)

router.post("/confirm-ride", 
    authCaptain,
    body("rideId").notEmpty().withMessage("Ride ID is required"),
    confirmRide
);

router.get("/start-ride", 
    authCaptain,
    query("rideId").notEmpty().withMessage("Ride ID is required"),
    query("otp").notEmpty().isLength({min: 4}).withMessage("OTP is required"),
    startRide
);

router.post("/end-ride",
    authCaptain,
    body("rideId").notEmpty().withMessage("Ride ID is required"),
    endRide
);

module.exports = router;