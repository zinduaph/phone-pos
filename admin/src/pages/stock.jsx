
import { useState, useEffect } from "react";
import { backendUrl } from "../App";
import toast from "react-hot-toast";
import axios from "axios";

const Stock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/product/all`);
      if (response.data.success || response.data.products) {
        setProducts(response.data.products || response.data);
        toast.success("Products loaded successfully");
      } else {
        toast.error(response.data.message || "Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error(error.response?.data?.message || "Error loading products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    try {
      const response = await axios.delete(`${backendUrl}/api/product/${productId}`);
      if (response.data.success) {
        setProducts(products.filter(p => p._id !== productId));
        toast.success("Product deleted successfully");
      } else {
        toast.error(response.data.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Error deleting product");
    }
  };

  return (
    <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Inventory</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Product Stock</h1>
          </div>
          <p className="max-w-2xl text-sm text-[#556778] md:text-base">
            View and manage all products in your inventory with real-time stock levels.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-[#547A95]">Loading products...</div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#556778]">No products added yet. Start by uploading a product.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Grid View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#2C3947]/10">
                    <th className="text-left py-4 px-4 text-sm font-semibold text-[#547A95] uppercase tracking-[0.15em]">
                      Image
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-[#547A95] uppercase tracking-[0.15em]">
                      Product Name
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-[#547A95] uppercase tracking-[0.15em]">
                      Price (Ksh)
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-[#547A95] uppercase tracking-[0.15em]">
                      Stock
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-[#547A95] uppercase tracking-[0.15em]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b border-[#2C3947]/10 hover:bg-[#F4F7FA] transition">
                      <td className="py-4 px-4">
                        <img
                          src={product.imageFile}
                          alt={product.productName}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-sm text-[#2C3947] font-medium">{product.productName}</td>
                      <td className="py-4 px-4 text-sm text-[#556778]">
                        {Number(product.price).toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`text-sm font-semibold px-3 py-1 rounded-full ${
                            product.stock > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="text-sm font-semibold text-red-600 hover:text-red-800 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="rounded-[28px] border border-[#2C3947]/10 bg-[#F4F7FA] shadow-sm overflow-hidden"
                >
                  <div className="p-4 space-y-3">
                    <img
                      src={product.imageFile}
                      alt={product.productName}
                      className="w-full h-40 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#2C3947]">{product.productName}</p>
                      <p className="text-xs text-[#556778] mt-1">
                        Price: Ksh {Number(product.price).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span
                        className={`text-sm font-semibold px-3 py-1 rounded-full ${
                          product.stock > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        Stock: {product.stock}
                      </span>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-sm font-semibold text-red-600 hover:text-red-800 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            onClick={fetchProducts}
            className="rounded-2xl bg-[#547A95] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#447085]"
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
};

export default Stock;