import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductBySlug } from "../services/api";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

function ProductPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedStorage, setSelectedStorage] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getProductBySlug(slug);
      const data = res.data;

      setProduct(data);

      const firstVariant = data.variants[0];
      setSelectedColor(firstVariant.color);
    };

    fetchData();
  }, [slug]);


  useEffect(() => {
    if (!product || !selectedColor) return;

    const firstStorageForColor = product.variants.find(
      (v) => v.color === selectedColor
    );

    if (firstStorageForColor) {
      setSelectedStorage(firstStorageForColor.storage);
    }
  }, [selectedColor, product]);


  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showModal]);

  if (!product) return null;

  const selectedColorData = product.colors.find(
    (c) => c.name === selectedColor
  );

  const selectedVariant = product.variants.find(
    (v) => v.color === selectedColor && v.storage === selectedStorage
  );

  const uniqueStorage = [
    ...new Set(
      product.variants
        .filter((v) => v.color === selectedColor)
        .map((v) => v.storage)
    )
  ];

  const uniqueColors = product.colors.map((c) => c.name);

  const galleryImages =
    selectedColorData?.images?.length > 0
      ? [...selectedColorData.images, ...product.productImages]
      : product.productImages;

  const discount = selectedVariant
    ? Math.round(
      ((selectedVariant.mrp - selectedVariant.price) /
        selectedVariant.mrp) *
      100
    )
    : 0;

  const isOutOfStock = selectedVariant?.stock === 0;

  return (
    <div className="px-12 py-12 mt-4 bg-[#F7F9FA] min-h-screen">

      <div className="grid md:grid-cols-2 gap-8 ">

        <div className=" flex flex-col gap-10">
          <div className="flex gap-6">
            <div className="flex flex-col gap-4">
              {galleryImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-25 h-25 p-2 object-contain border rounded-sm cursor-pointer ${selectedImageIndex === index
                    ? "border-[#014751]"
                    : "border-gray-200"
                    }`}
                />
              ))}
            </div>

            <div
              className="flex-1 bg-white rounded-sm  p-20 flex items-center justify-center cursor-pointer"
              onClick={() => setShowModal(true)}
            >
              <img
                src={galleryImages[selectedImageIndex]}
                alt=""
                className="h-112 object-contain"
              />
            </div>
          </div>
          <div className="mt-10">
            <h3 className="text-2xl text-[#014751] font-semibold mb-6 border-b pb-2">
              Product Specifications
            </h3>

            <div className="bg-white shadow-sm rounded-sm p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(product.specifications || {}).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-lg"
                  >
                    <span className="text-gray-600  text-[14px] font-medium  capitalize">
                      {key.replace(/_/g, " ")}
                    </span>
                    <span className="text-gray-900 text-[14px] font-semibold text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        <div>

          <h1 className="text-3xl font-semibold py-4 text-[#014751]">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <FaStar className="text-yellow-400" />
            <span>{product.rating}</span>
            <span>({product.totalReviews} reviews)</span>
          </div>

          {selectedVariant && (
            <div className="mt-4">
              <span className="text-2xl font-bold text-[#014751]">
                ₹{selectedVariant.price.toLocaleString()}
              </span>

              <span className="ml-3 text-lg line-through text-gray-400">
                ₹{selectedVariant.mrp.toLocaleString()}
              </span>

              <span className="ml-2 text-green-600">
                {discount}% off
              </span>

              <div className={`mt-1 text-sm ${isOutOfStock ? "text-red-600" : "text-green-600"
                }`}>
                {isOutOfStock
                  ? "Out of Stock"
                  : `In Stock (${selectedVariant.stock} left)`}
              </div>
            </div>
          )}


          <div className="mt-8">
            <h3 className="font-medium mb-3">Color</h3>
            <div className="flex gap-3">
              {uniqueColors.map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setSelectedColor(color);
                    setSelectedImageIndex(0);
                    setSelectedPlan(null);
                  }}
                  className={`px-4 py-2 border  text-[14px] rounded ${selectedColor === color
                    ? "border-[#014751] bg-[#014751]  text-white"
                    : "border-gray-300"
                    }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>


          <div className="mt-6">
            <h3 className="font-medium mb-3">Storage</h3>
            <div className="flex gap-3">
              {uniqueStorage.map((storage) => (
                <button
                  key={storage}
                  onClick={() => {
                    setSelectedStorage(storage);
                    setSelectedPlan(null);
                  }}
                  className={`px-4 py-2 border  text-[14px] rounded ${selectedStorage === storage
                    ? "border-[#014751] bg-[#014751] text-white"
                    : "border-gray-300"
                    }`}
                >
                  {storage}
                </button>
              ))}
            </div>
          </div>


          {selectedVariant && selectedVariant.emiPlans && (
            <div className="mt-10 bg-white rounded-sm p-6 shadow-sm">

              <h3 className="font-semibold text-lg mb-5">
                Choose Payment Option
              </h3>

              <div
                onClick={() => setSelectedPlan("full")}
                className={`border p-4  text-[14px] rounded-lg cursor-pointer mb-4 ${selectedPlan === "full"
                  ? "border-[#014751] bg-[#F0FBFF]"
                  : "border-gray-200"
                  }`}
              >
                Pay Full Amount ₹{selectedVariant.price.toLocaleString()}
              </div>

              {selectedVariant.emiPlans.map((plan, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedPlan(index)}
                  className={`border rounded-lg p-4 cursor-pointer mb-3 ${selectedPlan === index
                    ? "border-[#014751] bg-[#F0FBFF]"
                    : "border-gray-200"
                    }`}
                >
                  <div className="flex justify-between">
                    <span className=" text-[14px] font-medium">
                      ₹{plan.monthlyPayment.toLocaleString()} × {plan.tenure} months
                    </span>

                    {plan.interestRate === 0 && (
                      <span className="text-gray-600">
                        0% EMI
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>Interest: {plan.interestRate}%</span>
                    {plan.cashback > 0 && (
                      <span className="text-green-600">
                        Cashback ₹{plan.cashback}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            disabled={selectedPlan == null || isOutOfStock}
            className="mt-8 w-full bg-[#014751] text-white py-3 rounded-lg disabled:bg-gray-300"
          >
            Proceed
          </button>





        </div>
      </div>

      <div className="mt-20 bg-white rounded-sm shadow-sm p-10">

        <h2 className="text-2xl font-semibold text-[#014751] mb-10 border-b pb-4">
          Ratings & Reviews
        </h2>

        <div className="grid md:grid-cols-2 gap-16">

          <div>
            <h3 className="text-xl font-semibold mb-6 text-[#014751]">
              Write a Review
            </h3>

            <form className="space-y-5">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#014751]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Rating
                </label>

                <div className="flex items-center gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={22}
                      className={`cursor-pointer transition ${(hover || rating) >= star
                        ? "text-yellow-400"
                        : "text-gray-300"
                        }`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                    />
                  ))}
                </div>

              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Comment
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your review..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#014751]"
                />
              </div>

              <button
                type="button"
                className="w-full bg-[#014751] text-white py-3 rounded-lg hover:bg-[#023d45] transition font-medium"
              >
                Submit Review
              </button>
            </form>
          </div>


          <div>
            <h3 className="text-xl font-semibold mb-8 text-[#014751]">
              Customer Reviews ({product.totalReviews})
            </h3>

            <div className="space-y-8 max-h-130 overflow-y-auto pr-3">

              {product.reviews?.map((review, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:border-[#014751]/40 transition duration-300"
                >

                  <div className="flex justify-between items-start mb-4">

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-full bg-[#014751] text-white flex items-center justify-center font-semibold text-sm">
                        {review.user?.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800 text-sm">
                          {review.user}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {review.date}
                        </p>
                      </div>

                    </div>


                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          size={16}
                          className={
                            i < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed border-t pt-4">
                    {review.comment}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </div>
      </div>




      {showModal && (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
          <button
            onClick={() => setShowModal(false)}
            className="absolute top-6 right-6 text-white text-3xl"
          >
            <IoClose />
          </button>

          <button
            onClick={() =>
              setSelectedImageIndex((prev) =>
                prev === 0 ? galleryImages.length - 1 : prev - 1
              )
            }
            className="absolute left-8 text-white text-4xl"
          >
            <IoChevronBack />
          </button>

          <img
            src={galleryImages[selectedImageIndex]}
            alt=""
            className="max-h-[80vh] object-contain"
          />

          <button
            onClick={() =>
              setSelectedImageIndex((prev) =>
                prev === galleryImages.length - 1 ? 0 : prev + 1
              )
            }
            className="absolute right-8 text-white text-4xl"
          >
            <IoChevronForward />
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductPage;