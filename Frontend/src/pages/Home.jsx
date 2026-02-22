import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import Loader from "../components/common/Loader";
import ProductCard from "../components/product/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    brands: [],
    minPrice: 0,
    maxPrice: 200000,
    tenure: "all",
    zeroInterest: false,
    cashbackOnly: false,
    sort: "default",
    page: 1,
    limit: 6
  });

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts(filters);
      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    } finally {
      setLoading(false);
    }
  };

  const toggleBrand = (brand) => {
    const updated = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];

    setFilters({ ...filters, brands: updated, page: 1 });
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen px-8 py-12 mt-2">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <h1 className=" font-bold text-[24px] leading-8 text-[#014751]  mb-3">
            All Products
          </h1>

          <p className="text-black text-[16px] mb-8">
            Choose flexible EMI options that suit your budget.
          </p>


          <div className="mb-8">
            <h3 className="font-medium mb-3 text-[18px] ">Brand</h3>
            {["Apple", "Samsung", "OnePlus", "Google", "Xiaomi", "Vivo", "Realme", "Nothing", "Motorola", "Asus"].map((brand) => (
              <label key={brand} className="flex items-center text-black text-[16px] gap-3 mb-2">
                <input
                  type="checkbox"
                  onChange={() => toggleBrand(brand)}
                  checked={filters.brands.includes(brand)}
                  className=" w-4 h-4 accent-[#014751]  focus:border-black"
                />
                {brand}
              </label>
            ))}
          </div>

          <div className="border-b mb-6"></div>


          <div className="mb-6">
            <h3 className="font-medium mb-3 text-[18px]">Price Range</h3>
            <select
              className="w-full border p-1 py-2 rounded"
              onChange={(e) => {
                const value = e.target.value;
                if (value === "mid")
                  setFilters({ ...filters, minPrice: 60000, maxPrice: 120000 });
                if (value === "high")
                  setFilters({ ...filters, minPrice: 120000, maxPrice: 200000 });
                if (value === "all")
                  setFilters({ ...filters, minPrice: 0, maxPrice: 200000 });
              }}
            >
              <option value="all">All</option>
              <option value="mid">₹60k - ₹1.2L</option>
              <option value="high">Above ₹1.2L</option>
            </select>
          </div>


          <div className="mb-6">
            <h3 className="font-medium mb-3 text-[18px]">Sort By</h3>

            <select
              className="w-full border p-1 py-2 rounded"
              onChange={(e) =>
                setFilters({ ...filters, sort: e.target.value })
              }
            >
              <option value="default">Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>



          <div className="mb-6">
            <h3 className="font-medium mb-3 text-[18px]">EMI Tenure</h3>
            <select
              className="w-full border p-1 py-2 rounded"
              onChange={(e) =>
                setFilters({ ...filters, tenure: e.target.value })
              }
            >
              <option value="all">All</option>
              <option value="3">3 Months</option>
              <option value="6">6 Months</option>
              <option value="9">9 Months</option>
              <option value="12">12 Months</option>
            </select>
          </div>


          <label className="flex items-center gap-3  text-[14px] mb-3">
            <input
              type="checkbox"
              onChange={(e) =>
                setFilters({ ...filters, zeroInterest: e.target.checked })
              }
              className=" w-4 h-4 accent-[#014751]  focus:border-black"
            />
            0% Interest Only
          </label>

          <label className="flex items-center  text-[14px] gap-3">
            <input
              type="checkbox"
              onChange={(e) =>
                setFilters({ ...filters, cashbackOnly: e.target.checked })
              }
              className=" w-4 h-4 accent-[#014751]  focus:border-black"
            />
            Cashback Available
          </label>

        </div>

        <div className="md:col-span-3">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full mt-40">
                <Loader />

              </div>

            ) : products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <p className="col-span-full mt-40 text-xl text-center font-normal">
                No products available
              </p>
            )}
          </div>

          {products && products.length > 0 && <div className="flex justify-center items-center mt-22 gap-2">


            <button
              disabled={filters.page === 1}
              onClick={() =>
                setFilters({ ...filters, page: filters.page - 1 })
              }
              className={`px-6 py-1 rounded-sm border transition
      ${filters.page === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"}
    `}
            >
              Prev
            </button>


            {[...Array(totalPages)].map((_, i) => {
              const pageNumber = i + 1;
              const isActive = filters.page === pageNumber;

              return (
                <button
                  key={i}
                  onClick={() =>
                    setFilters({ ...filters, page: pageNumber })
                  }
                  className={`px-6 py-1 rounded-sm border transition
          ${isActive
                      ? "bg-[#014751] text-white border-black"
                      : "bg-white hover:bg-gray-100"}
        `}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              disabled={filters.page === totalPages}
              onClick={() =>
                setFilters({ ...filters, page: filters.page + 1 })
              }
              className={`px-6 py-1 rounded-sm border transition
      ${filters.page === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"}
    `}
            >
              Next
            </button>

          </div>}

        </div>
      </div>
    </div>
  );
}

export default Home;