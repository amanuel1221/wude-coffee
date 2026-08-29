const dotenv = require("dotenv");

dotenv.config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;


// ========================================
// DATABASE
// ========================================

connectDB();


// ========================================
// SERVER
// ========================================

app.listen(PORT, () => {
  console.log(`Wude Coffee API running on port ${PORT}`);
});