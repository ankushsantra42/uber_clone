const captainModel = require("../models/captain.model");
const { validationResult } = require("express-validator");
const {createCaptain} = require("../service/captain.service");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../models/blacklistToken.model");

// Ensure the correct field name in the index
// captainSchema.index({ "vehicle.numberPlate": 1 }, { unique: true, sparse: true });

module.exports.registerCaptain = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }
    const { fullName, email, password, vehicle } = req.body;
    const { firstName, lastName } = fullName;
    const { color, numberPlate, capacity, vehicleType } = vehicle;

    try {
        // Check if captain with email already exists
        const existecaptain = await captainModel.findOne({ email });
        if (existecaptain) {
            return res.status(400).json({ message: "Captain with this email already exists." });
        }

        // Check if the number plate already exists
        const existingVehicle = await captainModel.findOne({ "vehicle.numberPlate": numberPlate });
        if (existingVehicle) {
            return res.status(400).json({ message: "Vehicle with this number plate already exists." });
        }

        const hashedPassword = await captainModel.hashPassword(password);
        const captain = await createCaptain({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            color,
            numberPlate,
            capacity,
            vehicleType
        });

        const token = captain.generateAuthToken();
        return res.status(201).json({ token, captain });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Something went wrong, please try again." });
    }
};



module.exports.loginCaptain = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    const captain = await captainModel.findOne({ email }).select("+password");
    if (!captain) {
        return res.status(401).json({ message: "Invalid email" });
    }
    const isMatch = await captain.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
    }
    const token = captain.generateAuthToken();
    res.cookie("token", token); 
    

    console.log(`Captain ${captain.email} logged in successfully.`);
    
    return res.status(200).json({ token, captain });
}


module.exports.captainProfile = async (req, res, next) => {
    const captain = req.captain;

    if (!captain) {
        return res.status(401).json({ message: 'Unauthorized' });
    }


    return res.status(200).json({ captain });
}

module.exports.logoutCaptain= async(req, res, next) => {
    const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '')
    if(token)
    {
        await blacklistTokenModel.create({token})
    }

    res.clearCookie("token", {httpOnly: true, secure: true})

    return res.status(200).json({message: "Logout successfully"})
}
