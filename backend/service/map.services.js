const axios = require('axios');
const captainModel = require('../models/captain.model');

module.exports.getAddressCoordinate = async (address) => {
    try {
        // Replace with your geocoding API URL (e.g., OpenStreetMap Nominatim or any other service)
        const geocodingUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1`;

        // Make a GET request to the geocoding API with a User-Agent header
        const response = await axios.get(geocodingUrl, {
            headers: {
                'User-Agent': 'UberClone/1.0 (your-nitish70477@gmail.com)', // Replace with your app name and email
            },
        });

        // Check if the response contains valid data
        if (response.data && response.data.length > 0) {
            const { lat, lon } = response.data[0]; // Extract latitude and longitude from the first result
            return {
                latitude: parseFloat(lat),
                longitude: parseFloat(lon),
            };
        } else {
            throw new Error('No coordinates found for the given address.');
        }
    } catch (error) {
        console.error('Error fetching coordinates:', error.message);
        throw new Error('Failed to fetch coordinates. Please try again later.');
    }
};


// const axios = require('axios');

// Function to calculate the Haversine distance between two coordinates
const calculateHaversineDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in kilometers
    const toRadians = (degree) => (degree * Math.PI) / 180;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in kilometers
};

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Origin and destination are required.');
    }

    try {
        // Fetch coordinates for the origin
        const originUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(origin)}&format=json&addressdetails=1`;
        const originResponse = await axios.get(originUrl, {
            headers: {
                'User-Agent': 'UberClone/1.0 (your-nitish70477@gmail.com)', // Replace with your app name and email
            },
        });

        if (!originResponse.data || originResponse.data.length === 0) {
            throw new Error('No coordinates found for the origin address.');
        }

        const { lat: originLat, lon: originLon } = originResponse.data[0];

        // Fetch coordinates for the destination
        const destinationUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(destination)}&format=json&addressdetails=1`;
        const destinationResponse = await axios.get(destinationUrl, {
            headers: {
                'User-Agent': 'UberClone/1.0 (your-nitish70477@gmail.com)', // Replace with your app name and email
            },
        });

        if (!destinationResponse.data || destinationResponse.data.length === 0) {
            throw new Error('No coordinates found for the destination address.');
        }

        const { lat: destinationLat, lon: destinationLon } = destinationResponse.data[0];

        // Calculate the distance using the Haversine formula
        const distance = calculateHaversineDistance(
            parseFloat(originLat),
            parseFloat(originLon),
            parseFloat(destinationLat),
            parseFloat(destinationLon)
        );

        // Estimate time assuming an average speed of 30 km/h
        const averageSpeed = 30; // in km/h
        const time = distance / averageSpeed; // Time in hours

        return {
            distance: parseFloat(distance.toFixed(2)), // Return as a number
            time: parseFloat((time * 60).toFixed(2)), // Convert hours to minutes and return as a number
        };
    } catch (error) {
        console.error('Error calculating distance and time:', error.message);
        throw new Error('Failed to calculate distance and time. Please try again later.');
    }
};

module.exports.getCompleteSuggestion = async (input) => {
    if (!input) {
        throw new Error('Input is required for suggestions.');
    }
    try {
        // Replace with your geocoding API URL (e.g., OpenStreetMap Nominatim or any other service)
        const suggestionUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&format=json&addressdetails=1`;

        // Make a GET request to the geocoding API with a User-Agent header
        const response = await axios.get(suggestionUrl, {
            headers: {
                'User-Agent': 'UberClone/1.0 (your-nitish70477@gmail.com)', // Replace with your app name and email
            },
        });

        // Check if the response contains valid data
        if (response.data && response.data.length > 0) {
            return response.data.map((item) => ({
                label: item.display_name,
                value: item.display_name,
            }));
        } else {
            throw new Error('No suggestions found.');
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error.message);
        throw new Error('Failed to fetch suggestions. Please try again later.');
    }
};

module.exports.getcaptainsInRadius = async (latitude, longitude, radius) => {
    try {
        const captains = await captainModel.find({
            location: {
                $geoWithin: {
                    $centerSphere: [[longitude, latitude], radius / 6371], // Radius in km
                },
            },
        });

        return captains;
    } catch (error) {
        console.error('Error fetching captains in radius:', error.message);
        throw new Error('Failed to fetch captains in radius. Please try again later.');
    }
};
