const userModel = require('../models/user.model');

const userService = require('../service/user.service');
const { validationResult } = require('express-validator');
const blacklistTokenModel = require('../models/blacklistToken.model');
const bcrypt = require('bcrypt');

module.exports.registerUser = async (req, res,  next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }

    const { fullName, email, password } = req.body;
    const { firstName, lastName } = fullName;
    // const { firstName, lastName, email, password } = req.body;
    // console.log(req.body);
    const existedUser = await userModel.findOne({ email });
    //console.log(existedUser);
    if (existedUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await userModel.hashPassword(password);
    const user = await userService.createUser({
        firstName,
        lastName,
        email,
        password: hashedPassword
    });

    const token = user.generateAuthToken();

    return res.status(201).json({ token, user });
}

module.exports.loginUser = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }
    
    const { email, password } = req.body;
    //console.log(req.body);
    const user = await userModel.findOne({ email }).select('+password');
    //console.log(user);
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid  password' });
    }

    const token = user.generateAuthToken();
    res.cookie('token', token, { httpOnly: true, secure: true }); // Set the cookie with the token

    console.log(`User ${user.email} logged in successfully.`);
    


    
    return res.status(200).json({ token, user });
}
  
module.exports.userProfile = async (req, res, next) => {
    const user = req.user;
    if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    return res.status(200).json({ user });
}

module.exports.logoutUser = async (req, res, next) => {

    const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
    
    if (token) {
        await blacklistTokenModel.create({ token });
    }
    res.clearCookie('token'); // Clear the cookie
    console.log("logout sucessfully")
    return res.status(200).json({ message: 'Logout successfully' });
}