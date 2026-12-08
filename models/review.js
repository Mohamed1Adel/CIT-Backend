const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Review text is required"],
      trim: true,
    },
    personName: {
      type: String,
      required: [true, "Person name is required"],
      trim: true,
      maxlength: 100,
    },
    tripName: {
      type: String,
      default: "",
      trim: true,
      maxlength: 150,
    },
  },
  { timestamps: true }
);

const Review = mongoose.model("review", reviewSchema);

module.exports = Review;
