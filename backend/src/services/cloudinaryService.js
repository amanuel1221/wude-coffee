const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");


// ========================================
// UPLOAD MENU IMAGE
// ========================================

const uploadMenuImage = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "wude-coffee/menu",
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

    streamifier
      .createReadStream(fileBuffer)
      .pipe(stream);
  });
};


// ========================================
// DELETE MENU IMAGE
// ========================================

const deleteMenuImage = async (publicId) => {
  if (!publicId) {
    return;
  }

  return await cloudinary.uploader.destroy(
    publicId,
    {
      resource_type: "image",
    }
  );
};


module.exports = {
  uploadMenuImage,
  deleteMenuImage,
};