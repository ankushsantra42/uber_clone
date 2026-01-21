const express = require("express");
const router = express.Router();
const {authUser} = require("../middleware/auth.middleware");
const { getCoordinate, getDistanceTime, getCompleteSuggestion } = require("../controller/map.controller");
const {query} = require("express-validator");


router.get("/get-coordinate",
    query("address").isString().isLength({ min: 3}),
     authUser, getCoordinate);

router.get("/get-distance-time",
    query("origin").isString().isLength({ min: 3}),
    query("destination").isString().isLength({ min: 3}),
    authUser, getDistanceTime);

router.get("/get-suggestion",
    query("input").isString().isLength({ min: 3}),
    authUser, getCompleteSuggestion);


module.exports = router;