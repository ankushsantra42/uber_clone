const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const blacklistTokenModel = require('../models/blacklistToken.model');
const captainModel = require("../models/captain.model")


module.exports.authUser = async (req, res, next) => {
    const rawAuth = req.headers['authorization'];
    //console.log("Authorization Header:", rawAuth);
    //console.log("hiii")

    const token = rawAuth?.startsWith('Bearer ') ? rawAuth.split(' ')[1] : req.cookies.token;
    //console.log("Extracted Token:", token);

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized: Token not found' });
    }

    try {
        // Check if token is blacklisted
        const isBlacklisted = await blacklistTokenModel.findOne({ token });
        if (isBlacklisted) {
            return res.status(401).json({ message: 'Unauthorized: Token is blacklisted' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded._id);
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: User not found' });
        }

        req.user = user;
        return next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(401).json({ message: 'Unauthorized: Invalid or expired token' });
    }
};

 



module.exports.authCaptain = async (req, res, next) => {
    const token = req.cookies.token || req.header('Authorization')?.replace("Bearer ", '')
    if(!token)
    {
        return res.status(401).json({message: "Unothorized"})
    }
   // console.log(token)
    const blacklistToken = await blacklistTokenModel.findOne({token})
    //console.log(blacklistToken);
    if(blacklistToken){
        return res.status(401).json({message: "unthorizes token: token is balcklisted"})
    }

   try {
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
     const captain = await captainModel.findById(decoded._id );
     if(!captain){
        return res.status(401).json({message: "unthorized"})
     }
     req.captain = captain
     next()
   } catch (error) {
    return res.status(401).json({message:"unthorized"})
   }
}

