const mongoose = require("mongoose");

const bannerSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    buttonText: { type: String, required: true },
    image: { type: String, required: true },
    route: { type: String, default: "/(tabs)/" }, // Where clicking takes you
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

const Banner = mongoose.models.Banner || mongoose.model("Banner", bannerSchema); // Prevent overwrite error in hot reload
module.exports = Banner;
