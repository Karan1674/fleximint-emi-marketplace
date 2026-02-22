const mongoose = require("mongoose");
const slugify = require("slugify");

/* -------------------- Review Schema -------------------- */
const reviewSchema = new mongoose.Schema({
  user: { type: String, required: true },
  rating: { type: Number, required: true },
  comment: { type: String },
  date: { type: String }
});

/* -------------------- Variant Schema -------------------- */
const variantSchema = new mongoose.Schema({
  id: String,
  color: String,
  storage: String,
  mrp: Number,
  price: Number,
  stock: Number
});

/* -------------------- Color Schema -------------------- */
const colorSchema = new mongoose.Schema({
  name: String,
  images: [String]
});

/* -------------------- Product Schema -------------------- */
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: String,
    category: String,
    description: String,
    rating: Number,
    totalReviews: Number,
    totalSold: Number,
    warranty: String,
    returnPolicy: String,
    deliveryTime: String,

    slug: {
      type: String,
      unique: true,
      index: true
    },

    productImages: [String],
    colors: [colorSchema],

    specifications: {
      type: Map,
      of: String
    },

    reviews: [reviewSchema],

    variants: [variantSchema]
  },
  { timestamps: true }
);



productSchema.pre("save", async function (next) {
  if (!this.isModified("name")) return next();

  let baseSlug = slugify(this.name, {
    lower: true,
    strict: true
  });

  let slug = baseSlug;
  let counter = 1;

  while (await mongoose.models.Product.findOne({ slug })) {
    slug = `${baseSlug}-${counter++}`;
  }

  this.slug = slug;

  next();
});

module.exports = mongoose.model("Product", productSchema);