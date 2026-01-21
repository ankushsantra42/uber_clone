const http = require('http');
const app = require('./app');
const dotenv = require('dotenv');
const dbConnect = require('./db/dbconnect');
const { initializeSocket } = require('./socket');

dbConnect();

const port = process.env.PORT || 4000;

const server = http.createServer(app);

initializeSocket(server);

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 