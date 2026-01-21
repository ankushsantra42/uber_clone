// const captainModel = require("../models/captain.model");

// module.exports.createCaptain = async ({firstName, lastName, email, password, color, numberPlate, capacity, vehicleType}) => {

//     if (!firstName || !lastName || !email || !password || !color || !numberPlate || !capacity || !vehicleType) {
//         throw new Error("All fields are required");
//     }

//     const newCaptain = await captainModel.create({
//         fullName: {
//             firstName,
//             lastName
//           },
//           email,
//           password,
//           vehicle: {
//             color,
//             numberPlate,
//             capacity,
//             vehicleType
//           }
//     });
    
//     return newCaptain;

// };

const captainModel = require("../models/captain.model");

module.exports.createCaptain = async ({ firstName, lastName, email, password, color, numberPlate, capacity, vehicleType }) => {
    // Validate all required fields
    if (!firstName || !lastName || !email || !password || !color || !numberPlate || !capacity || !vehicleType) {
        throw new Error("All fields are required");
    }

    // Check if the captain already exists by email
    const existingCaptain = await captainModel.findOne({ email });
    if (existingCaptain) {
        throw new Error("Captain with this email already exists.");
    }

    // Check if the numberPlate already exists in the database
    const existingVehicle = await captainModel.findOne({ "vehicle.numberPlate": numberPlate });
    console.log(numberPlate)
    if (existingVehicle) {
        throw new Error("Vehicle with this number plate already exists.");
    }

    // Create new captain
    const newCaptain = await captainModel.create({
        fullName: {
            firstName,
            lastName
        },
        email,
        password,
        vehicle: {
            color,
            numberPlate,
            capacity,
            vehicleType
        }
    });

    return newCaptain;
};
