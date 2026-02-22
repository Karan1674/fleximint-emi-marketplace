import { Link } from "react-router-dom";

function ProductCard({ product }) {

  const firstVariant = product.variants[0];

  const discount = Math.round(
    ((firstVariant.mrp - firstVariant.price) / firstVariant.mrp) * 100
  );

  const lowestEmi = firstVariant.emiPlans?.length
    ? Math.min(...firstVariant.emiPlans.map(plan => plan.monthlyPayment))
    : null;

  const zeroInterest = firstVariant.emiPlans?.some(
    plan => plan.interestRate === 0
  );

  return (
    <Link to={`/products/${product.slug}`}>
      <div className="bg-white rounded-lg mb-5 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group border border-gray-100">

        <div className="relative flex justify-center items-center h-60">

          {discount > 0 && (
            <div className="absolute top-4 left-2 bg-[#014751] text-white text-[10px] px-3 py-1 rounded-full">
              Save {discount}%
            </div>
          )}

          <img
            src={product.colors[0].images[0]}
            alt={product.name}
            className="h-48 object-contain"
          />
        </div>

        <div className="p-4">

          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            {product.name}
          </h2>

          <div className="flex items-end gap-2 mb-3">
            <span className="text-lg font-bold text-[#014751]">
              ₹{firstVariant.price.toLocaleString()}
            </span>
            <span className="text-sm line-through text-gray-400">
              ₹{firstVariant.mrp.toLocaleString()}
            </span>
          </div>

          {lowestEmi && (
            <div className="bg-gray-50 rounded-lg p-3 mt-5 mb-3">
              <div className="flex items-center justify-between gap-3">
              <div className=" text-[14px] text-gray-600">
                EMI starting from
              </div>
              <div className=" text-[12px] font-semibold text-gray-900">
                ₹{lowestEmi.toLocaleString()} / month
              </div>


              </div>

              {zeroInterest && (
                <div className=" text-[12px] text-green-600 font-medium mt-1">
                  No Cost EMI Available
                </div>
              )}
            </div>
          )}

          <button className="w-full bg-[#014751]  text-[14px] text-white py-2 rounded-lg">
            Explore Plans
          </button>

        </div>
      </div>
    </Link>
  );
}

export default ProductCard;