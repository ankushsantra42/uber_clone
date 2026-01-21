const express = require("express");
const router = express.Router();
const {registerCaptain, loginCaptain, captainProfile, logoutCaptain} = require("../controller/captain.controller");
const { body } = require("express-validator");
const {authCaptain} = require("../middleware/auth.middleware")



// router.post("/register", [
//     body("fullName.firstName").notEmpty().withMessage("First name is required"),
//     body("fullName.lastName").notEmpty().withMessage("Last name is required"),
//     body("email").isEmail().withMessage("Email is required"),
//     body("password").notEmpty().withMessage("Password is required"),
//     body("vehicle.color").notEmpty().withMessage("Color is required"),
//     body("vehicle.numberPlate").notEmpty().withMessage("Number plate is required"),
//     body("vehicle.capacity").notEmpty().withMessage("Capacity is required"),
//     body("vehicle.vehicleType").notEmpty().withMessage("Vechile type is required")
// ], 
// registerCaptain);

// const express = require("express");
// const { body } = require("express-validator");
// // const router = express.Router();
// const { registerCaptain } = require("../controllers/captain.controller");

router.post("/register", [
    body("fullName.firstName").notEmpty().withMessage("First name is required"),
    body("fullName.lastName").notEmpty().withMessage("Last name is required"),
    body("email")
        .isEmail().withMessage("Valid email is required")
        .normalizeEmail(), // Optionally normalize the email
    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"), // Add password length check
    body("vehicle.color").notEmpty().withMessage("Color is required"),
    body("vehicle.numberPlate")
        .notEmpty().withMessage("Number plate is required")
        .isLength({ min: 6 }).withMessage("Number plate must be at least 6 characters") // Validate minimum length for number plate
        .toUpperCase(), // Ensure number plate is stored in uppercase
    body("vehicle.capacity")
        .notEmpty().withMessage("Capacity is required")
        .isInt({ min: 1 }).withMessage("Capacity must be a positive number"), // Validate that capacity is a positive integer
    body("vehicle.vehicleType")
        .notEmpty().withMessage("Vehicle type is required")
        .isIn(["car", "bike", "auto"]).withMessage("Vehicle type must be car, bike, or auto") // Validate that the vehicle type is one of the allowed values
], 
registerCaptain);

// module.exports = router;


router.post("/login", [
    body("email").isEmail().withMessage("Email is required"),
    body("password").notEmpty().withMessage("Password is required")
],
loginCaptain);

router.get("/profile",authCaptain, captainProfile);
router.get("/logout",authCaptain, logoutCaptain);


module.exports = router;