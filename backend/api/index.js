const app = require("../src/app");
const connectDB = require("../src/config/db");

let dbConnected = false;

const handler = async (req, res) => {
  if (!dbConnected) {
    await connectDB();
    dbConnected = true;
  }

  return app(req, res);
};

module.exports = handler;