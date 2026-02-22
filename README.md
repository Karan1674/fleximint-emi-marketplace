# 📌 Project Description

## FlexiMint – EMI-Based Smartphone Marketplace

FlexiMint is a full-stack web application that allows users to browse smartphones and explore multiple EMI plans backed by mutual fund financing.

The system dynamically calculates EMI plans for each product variant and supports advanced filtering, sorting, and pagination.

The application is built using:

* React (Vite) – Frontend
* Node.js + Express – Backend
* MongoDB + Mongoose – Database

All product and EMI data is retrieved dynamically from MongoDB via REST APIs.

---

# 🧠 Backend Architecture

## 1️⃣ Express Server

* Uses `cors`
* Uses `express.json()`
* Connects to MongoDB using `mongoose.connect`
* Routes mounted at:

```bash
/api/products
```

---

## 2️⃣ Slug System

* Each product has a unique `slug`
* Auto-generated using `slugify`
* Ensures uniqueness by appending counter if duplicate

Example:

```bash
Samsung Galaxy S24 Ultra
→ samsung-galaxy-s24-ultra
```

---

# 💰 EMI Calculation Logic 

Global EMI Plans defined in backend:

```js
[
  { tenure: 3, interestRate: 0 },
  { tenure: 6, interestRate: 8 },
  { tenure: 9, interestRate: 10 },
  { tenure: 12, interestRate: 12 }
]
```

---

## EMI Formula Used

For non-zero interest:

EMI = (P × R × (1 + R)^N) / ((1 + R)^N − 1)

Where:

* P = Principal amount (Variant Price)
* R = Monthly interest rate
  = (Annual Interest Rate / 12) / 100
* N = Number of months (Tenure)

Example:

If:

* Price = ₹124999
* Interest = 8% annually
* Tenure = 6 months

Then:

R = 8 / 12 / 100
R = 0.006666

EMI is calculated using compound interest formula.

---

## For 0% Interest Plan

If interestRate === 0:

EMI = Price / Months

Example:

₹124999 / 3 months
= ₹41666 per month

---

## Cashback Logic

If interestRate === 0:

```bash
cashback = 2000
```

Otherwise:

```bash
cashback = 0
```

---


# 🔌 API Endpoints

---

# 1️⃣ GET /api/products

## What It Does

* Filters by brand
* Filters by price range
* Filters by EMI tenure
* Filters by zero interest
* Filters by cashback
* Supports sorting
* Supports pagination
* Dynamically injects EMI plans into variants
* Adds computed fields:

  * basePrice
  * baseMrp
  * baseEmiPlans

---

## Example Request

```bash
GET /api/products?brands=Samsung&sort=price_desc&page=1&limit=6
```

---

## Actual Response Structure 

```json
{
  "products": [
    {
      "_id": "65f0abc123",
      "name": "Samsung Galaxy S24 Ultra",
      "brand": "Samsung",
      "category": "Smartphones",
      "description": "Samsung flagship device",
      "rating": 4.7,
      "totalReviews": 2100,
      "slug": "samsung-galaxy-s24-ultra",

      "variants": [
        {
          "color": "Titanium Gray",
          "storage": "256GB",
          "mrp": 129999,
          "price": 124999,
          "stock": 20,
          "emiPlans": [
            {
              "tenure": 3,
              "interestRate": 0,
              "monthlyPayment": 41666,
              "cashback": 2000
            },
            {
              "tenure": 6,
              "interestRate": 8,
              "monthlyPayment": 21900,
              "cashback": 0
            }
          ]
        }
      ],

      "basePrice": 124999,
      "baseMrp": 129999,
      "baseEmiPlans": [
        {
          "tenure": 3,
          "interestRate": 0,
          "monthlyPayment": 41666,
          "cashback": 2000
        }
      ]
    }
  ],
  "totalPages": 2
}
```

Important:

* `basePrice` = lowest variant price
* `baseEmiPlans` = EMI plans of lowest priced variant

---

# 2️⃣ GET /api/products/:slug

## What It Does

* Finds product using slug
* Injects EMI plans into every variant
* Returns full product details

---

## Example Request

```bash
GET /api/products/samsung-galaxy-s24-ultra
```

---

## Actual Response Structure

```json
{
  "_id": "65f0abc123",
  "name": "Samsung Galaxy S24 Ultra",
  "brand": "Samsung",
  "category": "Smartphones",
  "description": "Samsung flagship device",
  "rating": 4.7,
  "totalReviews": 2100,
  "totalSold": 1200,
  "warranty": "1 Year Samsung Warranty",
  "returnPolicy": "7 Days Replacement",
  "deliveryTime": "3-5 Business Days",
  "slug": "samsung-galaxy-s24-ultra",

  "productImages": ["image1.jpg", "image2.jpg"],

  "colors": [
    {
      "name": "Titanium Gray",
      "images": ["gray.jpg"]
    }
  ],

  "specifications": {
    "display": "6.8-inch AMOLED 120Hz",
    "processor": "Snapdragon 8 Gen 3",
    "battery": "5000mAh"
  },

  "reviews": [
    {
      "user": "Arjun",
      "rating": 5,
      "comment": "Best Android phone.",
      "date": "2025-02-05"
    }
  ],

  "variants": [
    {
      "color": "Titanium Gray",
      "storage": "256GB",
      "mrp": 129999,
      "price": 124999,
      "stock": 20,
      "emiPlans": [
        {
          "tenure": 3,
          "interestRate": 0,
          "monthlyPayment": 41666,
          "cashback": 2000
        }
      ]
    }
  ]
}
```

If product not found:

```json
{
  "message": "Product not found"
}
```

---

# 🧱 Database Schema

## Product Schema

```
name: String (required)
brand: String
category: String
description: String
rating: Number
totalReviews: Number
totalSold: Number
warranty: String
returnPolicy: String
deliveryTime: String
slug: String (unique)
productImages: [String]
colors: [ColorSchema]
specifications: Map<String>
reviews: [ReviewSchema]
variants: [VariantSchema]
timestamps: true
```

---

## Variant Schema

```
id: String
color: String
storage: String
mrp: Number
price: Number
stock: Number
```

---

## Review Schema

```
user: String (required)
rating: Number (required)
comment: String
date: String
```

---

# 🎯 Frontend Flow 

Home Page:

* Fetches products with filters
* Displays lowest variant price
* Shows EMI starting amount
* Shows "No Cost EMI" if available
* Pagination implemented

Product Page:

* Fetches product by slug
* Auto-selects first color
* Auto-selects first storage
* Calculates discount
* Select EMI plan
* Modal image viewer
* Reviews section (static UI)

---
