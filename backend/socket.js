const { Server } = require("socket.io");
const userModel = require("./models/user.model");
const captainModel = require("./models/captain.model");

let io = null;

/**
 * Initializes the Socket.IO server.
 * @param {http.Server} server - The HTTP server instance.
 */
function initializeSocket(server) {
    io = new Server(server, {
        cors: {
            origin: "*", // Adjust as needed for security
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {
        console.log("A user connected:", socket.id);

        socket.on('join', async (data) => {
            const { userId, userType } = data;
            console.log("User joined:", userId, userType);

            if (userType === 'user') {
                await userModel.findByIdAndUpdate(userId, { socketId: socket.id });
            } else if (userType === 'captain') {
                await captainModel.findByIdAndUpdate(userId, { socketId: socket.id });
            }
        });

        socket.on("updateLocationCaptain", async (data) => {
            const { userId, location } = data;
            console.log("Location update from captain:", userId, location);
            if (!userId ) {
                console.error("Invalid data received:", data);
                return;
            }
            if (!location || !location.latitude || !location.longitude) {
                console.error("Invalid location data:", location);
                return;
            }
            await captainModel.findByIdAndUpdate(userId, { location:{
                latitude: location.latitude,
                longitude: location.longitude
            }});
    });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });
}

/**
 * Sends a message to all connected clients or a specific socket.
 * @param {string} event - The event name.
 * @param {any} message - The message/data to send.
 * @param {string} [socketId] - Optional socket ID to send to a specific client.
 */
function sendMessageToSocket(event, message, socketId) {
    if (!io) {
        console.error("Socket.io not initialized.");
        return;
    }
    if (socketId) {
        io.to(socketId).emit(event, message);
    } else {
        io.emit(event, message);
    }
}

module.exports = {
    initializeSocket,
    sendMessageToSocket
};