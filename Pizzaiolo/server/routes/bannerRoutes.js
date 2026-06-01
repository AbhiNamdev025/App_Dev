const express = require("express");
const router = express.Router();
const Banner = require("../models/bannerModel");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");

const protect = asyncHandler(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      res.status(401);
      throw new Error("Not authorized, token failed");
    }
  } else {
    res.status(401);
    throw new Error("Not authorized, no token");
  }
});

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized as an admin");
  }
};

// Get All Banners
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const banners = await Banner.find({});
    res.json(banners);
  }),
);

// Create Banner
router.post(
  "/",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const { title, subtitle, buttonText, image, route } = req.body;
    const banner = new Banner({
      title,
      subtitle,
      buttonText,
      image,
      route,
    });
    const createdBanner = await banner.save();
    res.status(201).json(createdBanner);
  }),
);

// Delete Banner
router.delete(
  "/:id",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const banner = await Banner.findById(req.params.id);
    if (banner) {
      await banner.deleteOne();
      res.json({ message: "Banner Removed" });
    } else {
      res.status(404);
      throw new Error("Banner not found");
    }
  }),
);

module.exports = router;
