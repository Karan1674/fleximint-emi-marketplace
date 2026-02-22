require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./models/Product");
const products = require("./data/dummyData"); 
const productRoutes = require("./routes/productRoutes");
const slugify = require("slugify");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Database Connected"))
    .catch(err => console.log(err));



// const seedProducts = async () => {
//   try {
//     await Product.deleteMany();

//     const productsWithSlug = products.map(product => ({
//       ...product,
//       slug: slugify(product.name, { lower: true, strict: true })
//     }));

//     await Product.insertMany(productsWithSlug);

//     console.log("Products Seeded Successfully");
//     process.exit();

//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };


// seedProducts();

app.use("/api/products", productRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));