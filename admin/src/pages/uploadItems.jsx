import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { backendUrl } from "../App";
const UploadItems = () => {
  const [productName, setProductName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  ;

  const handleSubmit = async (event) => {
    event.preventDefault();
      try {
        const formData = new FormData();
        formData.append('productName', productName);
        formData.append('price', price);
        formData.append('stock', stock);
        formData.append('imageFile', imageFile);

        if(!imageFile){
          toast.error('product image is required');
          return
        }

        // make the API call to upload the product
        const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
         headers: {
          'Content-Type': 'multipart/form-data'
         }
        });
        console.log(response.data)
        if(response.data.success) {
          setProductName('');
          setImageFile(null);
          setPrice('');
          setStock('');
          toast.success(response.data.message);
        } else {
          toast.error(response.data.message || 'Failed to upload product');
        }
      } catch (error) {
        console.error("Error uploading product:", error);
        toast.error(error.response?.data?.message || "An error occurred while uploading the product.");
      }
    
  };

  return (
    <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Admin upload</p>
          <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Add a new product</h1>
          <p className="mt-3 text-sm text-[#556778] md:text-base">
            Enter the product details below to upload a new item to inventory. Use the fields for name, image, price, and stock quantity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="space-y-2 text-sm font-medium text-[#2C3947]">
            Product name
            <input
              type="text"
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
              placeholder="Enter product name"
              className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#F4F7FA] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              required
            />
          </label>

          <label className="space-y-2 text-sm font-medium text-[#2C3947]">
            Product image
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setImageFile(event.target.files?.[0] || null)}
              className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#F4F7FA] px-4 py-3 text-[#2C3947] outline-none transition file:mr-4 file:rounded-full file:border-0 file:bg-[#547A95] file:px-4 file:py-2 file:text-sm file:text-white focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              required
            />
          </label>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Price (Ksh)
              <input
                type="number"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="0"
                min="0"
                className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#F4F7FA] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                required
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Units in stock
              <input
                type="number"
                value={stock}
                onChange={(event) => setStock(event.target.value)}
                placeholder="0"
                min="0"
                className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#F4F7FA] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                required
              />
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
           

            
          </div>

          <button
          
            type="submit"
            className="w-full rounded-2xl bg-[#547A95] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#447085]"
          >
            Upload product
          </button>
        </form>

        {imageFile && (
          <div className="mt-6 rounded-3xl border border-[#2C3947]/10 bg-[#F4F7FA] p-4 text-sm text-[#556778]">
            Selected file: <span className="font-semibold text-[#2C3947]">{imageFile.name}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadItems;