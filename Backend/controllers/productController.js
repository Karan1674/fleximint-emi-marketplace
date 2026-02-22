const Product = require("../models/Product");


const globalEmiPlans = [
  { tenure: 3, interestRate: 0 },
  { tenure: 6, interestRate: 8 },
  { tenure: 9, interestRate: 10 },
  { tenure: 12, interestRate: 12 }
];


const calculateEMI = (price, annualRate, months) => {
  if (annualRate === 0) {
    return Math.round(price / months);
  }

  const monthlyRate = annualRate / 12 / 100;

  const emi =
    (price * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return Math.round(emi);
};



exports.getProducts = async (req, res) => {
  try {
    const {
      brand,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 6
    } = req.query;

    let query = {};

    if (req.query.brands) {
      const brandArray = req.query.brands.split(",");
      query.brand = { $in: brandArray };
    }

    let products = await Product.find(query).lean();


    products = products.map(product => {

      const updatedVariants = product.variants.map(variant => {

        const emiPlans = globalEmiPlans.map(plan => ({
          tenure: plan.tenure,
          interestRate: plan.interestRate,
          monthlyPayment: calculateEMI(
            variant.price,
            plan.interestRate,
            plan.tenure
          ),
          cashback: plan.interestRate === 0 ? 2000 : 0
        }));

        return { ...variant, emiPlans };
      });

      const lowestVariant = updatedVariants.reduce((min, v) =>
        v.price < min.price ? v : min
      );

      return {
        ...product,
        variants: updatedVariants,
        basePrice: lowestVariant.price,
        baseMrp: lowestVariant.mrp,
        baseEmiPlans: lowestVariant.emiPlans
      };
    });


    if (minPrice || maxPrice) {
      products = products.filter(product =>
        product.basePrice >= (minPrice ? Number(minPrice) : 0) &&
        product.basePrice <= (maxPrice ? Number(maxPrice) : Infinity)
      );
    }


    if (sort === "price_asc") {
      products.sort((a, b) => a.basePrice - b.basePrice);
    }

    if (sort === "price_desc") {
      products.sort((a, b) => b.basePrice - a.basePrice);
    }

    if (req.query.tenure && req.query.tenure !== "all") {
      products = products.filter(product =>
        product.baseEmiPlans.some(plan =>
          plan.tenure === Number(req.query.tenure)
        )
      );
    }

    if (req.query.zeroInterest === "true") {
      products = products.filter(product =>
        product.baseEmiPlans.some(plan =>
          plan.interestRate === 0
        )
      );
    }

    if (req.query.cashbackOnly === "true") {
      products = products.filter(product =>
        product.baseEmiPlans.some(plan =>
          plan.cashback > 0
        )
      );
    }

    const start = (page - 1) * limit;
    const paginated = products.slice(start, start + Number(limit));

    res.json({
      products: paginated,
      totalPages: Math.ceil(products.length / limit)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



exports.getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug
    }).lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }


    const updatedVariants = product.variants.map(variant => {

      const emiPlans = globalEmiPlans.map(plan => ({
        tenure: plan.tenure,
        interestRate: plan.interestRate,
        monthlyPayment: calculateEMI(
          variant.price,
          plan.interestRate,
          plan.tenure
        ),
        cashback: plan.interestRate === 0 ? 2000 : 0
      }));

      return { ...variant, emiPlans };
    });

    res.json({
      ...product,
      variants: updatedVariants
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};