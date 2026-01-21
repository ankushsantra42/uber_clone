const express = require("express");
const router = express.Router();
const {body} = require("express-validator");
const { registerUser, loginUser, userProfile, logoutUser } = require("../controller/user.controller");
const  {authUser} = require("../middleware/auth.middleware");

router.post("/register", [
    body("fullName.firstName").notEmpty().withMessage("First name is required"),
    body("fullName.lastName").notEmpty().withMessage("Last name is required"),
    body("email").isEmail().withMessage("Email is required and must be valid"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
], registerUser);

router.post("/login", [
    body("email").isEmail().withMessage("Email is required and must be valid"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
], loginUser );

router.get("/profile", authUser, userProfile);
router.post("/logout", authUser, logoutUser);


module.exports = router;