import { Link } from "react-router-dom";
import {
    FiMenu,
    FiSearch,
    FiBriefcase,
    FiCreditCard
} from "react-icons/fi";
import { HiOutlineUserCircle } from "react-icons/hi";

function Navbar() {
    return (
        <>
            <div className="w-full fixed top-0 z-50 bg-[#F2FBFD]">
                <div className="flex items-center justify-between px-4 sm:px-6 xl:px-10 py-4">

              
                    <div className="flex items-center gap-6 lg:gap-12">

                        <Link to="/" className="font-inter whitespace-nowrap">
                            <span className="text-[#014751] font-bold text-2xl sm:text-3xl lg:text-4xl">
                                Flexi
                            </span>
                            <span className="text-xl sm:text-2xl lg:text-3xl">
                                Mint
                            </span>
                        </Link>

                        <div className="relative  md:block w-84 lg:w-96">
                            <input
                                type="text"
                                placeholder="Search for TV, Mobiles, Headphones & more"
                                className="w-full font-roboto text-[10px] md:text-sm bg-white border border-gray-200 rounded-lg py-2 lg:py-3 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-teal-400"
                            />
                            <FiSearch className="absolute right-3 top-2.5 text-[#014751] text-sm md:text-xl" />
                        </div>
                    </div>

        
                    <div className="hidden md:flex items-center gap-6 lg:gap-10">

                        <div className="flex items-center gap-2 cursor-pointer">
                            <FiBriefcase className="text-xl lg:text-2xl text-[#2cc4db]" />
                            <span className="font-roboto text-sm lg:text-base text-[#014751]">
                                For Business
                            </span>
                        </div>

                        <div className="flex items-center gap-2 cursor-pointer">
                            <FiCreditCard className="text-xl lg:text-2xl text-[#2cc4db]" />
                            <span className="font-roboto text-sm lg:text-base text-[#014751]">
                                Pay EMI
                            </span>
                        </div>

                        <div className="flex items-center gap-2 cursor-pointer">
                            <HiOutlineUserCircle className="text-xl lg:text-2xl text-[#2cc4db]" />
                            <span className="font-roboto text-sm lg:text-base text-[#014751]">
                                Sign In
                            </span>
                        </div>

                    </div>

     
                    <div className="md:hidden">
                        <FiMenu className="text-2xl text-[#014751] cursor-pointer" />
                    </div>
                </div>

      
       
            </div>

   
            <div className="flex flex-wrap items-center md:justify-between justify-center gap-6 md:gap-10 px-4 md:px-8 py-3 mt-25 text-gray-700 bg-white">

                <FiMenu className="text-2xl cursor-pointer" />

                {[
                    "Mobiles",
                    "Electronics",
                    "TV, AC & Appliances",
                    "Kitchen & Home",
                    "Health & Wellness",
                    "Fashion",
                    "Baby & Kids",
                    "Sports & Fitness"
                ].map((item) => (
                    <span
                        key={item}
                        className="cursor-pointer hover:text-teal-700 font-roboto font-medium text-sm md:text-base  text-[#706a6a]"
                    >
                        {item}
                    </span>
                ))}

            </div>
        </>
    );
}

export default Navbar;