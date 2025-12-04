import React from "react";
import { FaCartArrowDown } from "react-icons/fa";
import { useCartStore } from "./CartStore";
function ProductsUI() {
  const addToCart = useCartStore((state) => state.addToCart);
  const products = [
    {
      id: "1",
      name: "Smith Frag",
      price: "1250RS",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    },
    {
      id: "2",
      name: "Gold Prime",
      price: "2000RS",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    },
    {
      id: "3",
      name: "Hax",
      price: "1450RS",
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    },
    {
      id: "4",
      name: "Unique",
      price: "4900RS",
      image:
        "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop",
    },
    {
      id: "5",
      name: "OK",
      price: "4200RS",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    },
    {
      id: "6",
      name: "FAM",
      price: "1450RS",
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    },
    {
      id: "7",
      name: "UMX",
      price: "9300RS",
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop",
    },
    {
      id: "8",
      name: "OKX",
      price: "4980RS",
      image:
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
    },
    {
      id: "9",
      name: "PLZ",
      price: "900RS",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    },
    {
      id: "10",
      name: "Error",
      price: "6700RS",
      image:
        "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop",
    },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-green-600 font-bold font-serif mb-4">
            Our Products
          </h1>
          <h2 className="text-lg sm:text-xl lg:text-2xl text-green-500 font-semibold font-serif max-w-3xl mx-auto">
            Passionate about finding the{" "}
            <span className="text-2xl sm:text-3xl lg:text-4xl text-red-500 font-sans">
              RIGHT
            </span>{" "}
            product for every client...
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg sm:text-xl text-slate-800 mb-1">
                      {p.name}
                    </h3>
                    <p className="text-base sm:text-lg font-semibold text-green-600">
                      {p.price}
                    </p>
                  </div>
                  <button
                    className="ml-3 p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
                    aria-label={`Add ${p.name} to cart`}
                  >
                    <FaCartArrowDown
                      onClick={() => handleAddToCart(p)}
                      className="w-5 h-5 hover:rotate-45 duration-150"
                    />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsUI;
