const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },

    description: {
      type: String,
      required: true,
    },

    genre: {
      type: String,
      required: true,
    },

    language: {
      type: String,
      default: "English",
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    coverImage: {
      type: String,
      default: "default-book.jpg",
    },

    pdfUrl: {
      type: String,
      required: true,
    },

    previewPdfUrl: {
      type: String,
      default: "",
    },

    totalPages: {
      type: Number,
      default: 0,
    },

    publishedYear: {
      type: Number,
    },

    publisher: {
      type: String,
      default: "",
    },

    tags: [
      {
        type: String,
      },
    ],

    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },

    ratingsAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    totalSales: {
      type: Number,
      default: 0,
    },

    totalSalesByQuantity: {
      type: Number,
      default: 0,
    },

    totalViews: {
      type: Number,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    isApproved: {
      type: String,
      enum:["Pending","Approve","Reject"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Book", bookSchema);