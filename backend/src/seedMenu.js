require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const streamifier = require("streamifier");

const Menu = require("./models/Menu");
const cloudinary = require("./config/cloudinary");


// ========================================
// CONFIG
// ========================================

const FRONTEND_DIR = path.resolve(
  __dirname,
  "../../frontend"
);

const MENU_DATA_PATH = path.join(
  FRONTEND_DIR,
  "src",
  "data",
  "menuData.json"
);


// ========================================
// UPLOAD LOCAL IMAGE TO CLOUDINARY
// ========================================

const uploadImage = (filePath) => {
  return new Promise(
    (resolve, reject) => {
      const stream =
        cloudinary.uploader.upload_stream(
          {
            folder:
              "wude-coffee/menu",
            resource_type: "image",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

      const fileBuffer =
        fs.readFileSync(filePath);

      streamifier
        .createReadStream(fileBuffer)
        .pipe(stream);
    }
  );
};


// ========================================
// SEED
// ========================================

const seedMenu = async () => {
  try {
    console.log(
      "Connecting to MongoDB..."
    );

    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log(
      "MongoDB connected."
    );


    // ------------------------------------
    // READ JSON
    // ------------------------------------

    if (
      !fs.existsSync(
        MENU_DATA_PATH
      )
    ) {
      throw new Error(
        `Menu data file not found: ${MENU_DATA_PATH}`
      );
    }

    const menuData =
      JSON.parse(
        fs.readFileSync(
          MENU_DATA_PATH,
          "utf8"
        )
      );


    console.log(
      `Found ${menuData.length} menu items.`
    );


    // ------------------------------------
    // OPTIONAL:
    // CLEAR EXISTING MENU
    // ------------------------------------

    await Menu.deleteMany({});

    console.log(
      "Existing menu cleared."
    );


    // ------------------------------------
    // INSERT ITEMS
    // ------------------------------------

    const menuItems = [];


    for (
      let index = 0;
      index < menuData.length;
      index++
    ) {
      const item =
        menuData[index];

      console.log(
        `[${index + 1}/${menuData.length}] ${item.name}`
      );


      let imageUrl = "";
      let imagePublicId = "";


      // ----------------------------------
      // LOCAL IMAGE PATH
      // ----------------------------------

      if (item.image) {
        const relativeImagePath =
          item.image.startsWith("/")
            ? item.image.slice(1)
            : item.image;

        const imagePath =
          path.join(
            FRONTEND_DIR,
            "public",
            relativeImagePath
          );


        if (
          fs.existsSync(imagePath)
        ) {
          try {
            const uploaded =
              await uploadImage(
                imagePath
              );

            imageUrl =
              uploaded.secure_url;

            imagePublicId =
              uploaded.public_id;

            console.log(
              "  ✓ Image uploaded"
            );
          } catch (imageError) {
            console.error(
              "  ✗ Image upload failed:",
              imageError.message
            );
          }
        } else {
          console.log(
            `  ! Image not found: ${imagePath}`
          );
        }
      }


      // ----------------------------------
      // MONGODB DOCUMENT
      // ----------------------------------

      menuItems.push({
        name: item.name,

        category:
          item.category,

        price: Number(
          item.price
        ),

        description:
          item.description,

        ingredients:
          Array.isArray(
            item.ingredients
          )
            ? item.ingredients
            : [],

        image:
          imageUrl,

        imagePublicId:
          imagePublicId,

        isAvailable: true,
      });
    }


    // ------------------------------------
    // INSERT
    // ------------------------------------

    if (menuItems.length > 0) {
      await Menu.insertMany(
        menuItems
      );
    }


    console.log(
      `\n✓ Successfully seeded ${menuItems.length} menu items.`
    );

    process.exit(0);
  } catch (error) {
    console.error(
      "\nSeed Menu Error:",
      error
    );

    process.exit(1);
  }
};


seedMenu();