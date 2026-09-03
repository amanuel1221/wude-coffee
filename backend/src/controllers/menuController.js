const Menu = require("../models/Menu");

const {
  uploadMenuImage,
  deleteMenuImage,
} = require("../services/cloudinaryService");

exports.getMenuItems = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    const menuItems = await Menu.find(filter)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: menuItems.length,
      menuItems,
    });

  } catch (error) {
    console.error(
      "Get Menu Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to get menu items",
    });
  }
};

exports.getMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(
      req.params.id
    );

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }

    return res.status(200).json({
      success: true,
      menuItem,
    });

  } catch (error) {
    console.error(
      "Get Menu Item Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to get menu item",
    });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      description,
      ingredients,
      isAvailable,
    } = req.body;


    if (
      !name?.trim() ||
      !category?.trim() ||
      price === undefined ||
      price === null ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, category, price, and description are required",
      });
    }


    let image = "";
    let imagePublicId = "";


    if (req.file) {
      const result = await uploadMenuImage(
        req.file.buffer
      );

      image = result.secure_url;
      imagePublicId = result.public_id;
    }


    let parsedIngredients = [];

    if (ingredients) {
      try {
        parsedIngredients =
          typeof ingredients === "string"
            ? JSON.parse(ingredients)
            : ingredients;
      } catch (error) {
        parsedIngredients = [];
      }
    }


    const menuItem = await Menu.create({
      name,
      category,
      price,
      image,
      imagePublicId,
      description,
      ingredients: parsedIngredients,
      isAvailable:
        isAvailable !== undefined
          ? isAvailable === "true" ||
          isAvailable === true
          : true,
    });


    return res.status(201).json({
      success: true,
      message:
        "Menu item created successfully",
      menuItem,
    });

  } catch (error) {
    console.error(
      "Create Menu Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create menu item",
    });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(
      req.params.id
    );

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }


    const {
      name,
      category,
      price,
      description,
      ingredients,
      isAvailable,
    } = req.body;


    if (name !== undefined) {
      menuItem.name = name;
    }

    if (category !== undefined) {
      menuItem.category = category;
    }

    if (price !== undefined) {
      menuItem.price = price;
    }

    if (description !== undefined) {
      menuItem.description =
        description;
    }

    if (ingredients !== undefined) {
      try {
        menuItem.ingredients =
          typeof ingredients === "string"
            ? JSON.parse(ingredients)
            : ingredients;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid ingredients format",
        });
      }
    }

    if (isAvailable !== undefined) {
      menuItem.isAvailable =
        isAvailable === "true" ||
        isAvailable === true;
    }

    if (req.file) {

      const result = await uploadMenuImage(
        req.file.buffer
      );


      if (menuItem.imagePublicId) {
        try {
          await deleteMenuImage(
            menuItem.imagePublicId
          );
        } catch (deleteError) {
          console.error(
            "Old image deletion failed:",
            deleteError.message
          );
        }
      }


      menuItem.image =
        result.secure_url;

      menuItem.imagePublicId =
        result.public_id;
    }


    await menuItem.save();


    return res.status(200).json({
      success: true,
      message:
        "Menu item updated successfully",
      menuItem,
    });

  } catch (error) {
    console.error(
      "Update Menu Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update menu item",
    });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(
      req.params.id
    );

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found",
      });
    }


    if (menuItem.imagePublicId) {
      try {
        await deleteMenuImage(
          menuItem.imagePublicId
        );
      } catch (cloudinaryError) {
        console.error(
          "Cloudinary delete error:",
          cloudinaryError.message
        );
      }
    }


    await menuItem.deleteOne();


    return res.status(200).json({
      success: true,
      message:
        "Menu item deleted successfully",
    });

  } catch (error) {
    console.error(
      "Delete Menu Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to delete menu item",
    });
  }
};