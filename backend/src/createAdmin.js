const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const Admin = require("./models/Admin");

require("dotenv").config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (text) => {
  return new Promise((resolve) => {
    rl.question(text, resolve);
  });
};

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    console.log("\nConnected to MongoDB\n");

    // Get admin credentials
    const username = (
      await question("Enter admin username: ")
    )
      .trim()
      .toLowerCase();

    const password = await question(
      "Enter admin password: "
    );

    // Validate
    if (!username || !password) {
      console.log(
        "\nUsername and password are required."
      );

      process.exit(1);
    }

    if (password.length < 6) {
      console.log(
        "\nPassword must be at least 6 characters."
      );

      process.exit(1);
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      username,
    });

    if (existingAdmin) {
      console.log(
        "\nAn admin with this username already exists."
      );

      process.exit(1);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Create admin
    const admin = await Admin.create({
      username,
      password: hashedPassword,
      isActive: true,
    });

    console.log("\n================================");
    console.log("Admin created successfully!");
    console.log("================================");
    console.log(`Username: ${admin.username}`);
    console.log(`ID: ${admin._id}`);
    console.log("================================\n");

    process.exit(0);
  } catch (error) {
    console.error(
      "\nFailed to create admin:",
      error.message
    );

    process.exit(1);
  } finally {
    rl.close();
  }
};

createAdmin();