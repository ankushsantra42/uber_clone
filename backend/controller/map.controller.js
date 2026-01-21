const {getAddressCoordinate, getDistanceTime, getCompleteSuggestion }= require("../service/map.services")
const validationResult = require("express-validator").validationResult;

module.exports.getCoordinate = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {address} = req.query;

    try {
        const coordinates = await getAddressCoordinate(address);
        res.status(200).json(coordinates)
    } catch (error) {
        res.status(500).json({messsage:'internal server error'})
    }
}

module.exports.getDistanceTime = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {origin, destination} = req.query;

    try {
        const distanceTime = await getDistanceTime(origin, destination);
        res.status(200).json(distanceTime)
    } catch (error) {
        res.status(500).json({messsage:'internal server error'})
    }
}

module.exports.getCompleteSuggestion = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {input} = req.query;

    try {
        const suggestions = await getCompleteSuggestion(input);
        res.status(200).json(suggestions)
    } catch (error) {
        res.status(500).json({messsage:'internal server error'})
    }
}