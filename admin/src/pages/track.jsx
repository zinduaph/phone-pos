
import { Camera, Headphones, Laptop, Monitor, Phone, Tablet } from "lucide-react"
import { useEffect,useState } from "react";
const Track = () => {
  const [mostSoldProducts, setMostSoldProducts] = useState([]);

  const getMostSoldProducts = async () => {
    try {
      const response = await fetch('/api/sales/getMostSoldProducts') 
      if(response.data.success) {
        setMostSoldProducts(response.data.products);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching most sold products:", error);
      toast.error("An error occurred while fetching the most sold products.");
    }
  }
    return (
        <>
          <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Stock analysis</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Most sold vs least sold products</h1>
          </div>
          <p className="max-w-2xl text-sm text-[#556778] md:text-base">
            Compare your best-selling inventory with items that need more attention. The most sold and least sold categories are separated for easy review.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[28px] border border-[#547A95]/10 bg-[#F4F7FA] p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[#2C3947]">Most purchased</h2>
                <p className="mt-1 text-sm text-[#556778]">Top-selling product categories right now</p>
              </div>
              <span className="rounded-md bg-[#547A95] p-2 text-sm font-semibold text-white">Best sellers</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-3xl border border-[#547A95]/15 bg-white p-4 shadow-sm">
                <Phone size={28} className="text-[#547A95]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Phones</h3>
                  <p className="text-sm text-[#556778]">iPhone / Samsung are moving fast.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-[#547A95]/15 bg-white p-4 shadow-sm">
                <Tablet size={28} className="text-[#547A95]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Tablets</h3>
                  <p className="text-sm text-[#556778]">iPads remain in high demand.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-[#547A95]/15 bg-white p-4 shadow-sm">
                <Laptop size={28} className="text-[#547A95]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Laptops</h3>
                  <p className="text-sm text-[#556778]">MacBooks and HP laptops are top performers.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-[#547A95]/15 bg-white p-4 shadow-sm">
                <Headphones size={28} className="text-[#547A95]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Headphones</h3>
                  <p className="text-sm text-[#556778]">Beats / Sony headphones are selling quickly.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-[#2C3947]/10 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[#2C3947]">Least purchased</h2>
                <p className="mt-1 text-sm text-[#556778]">Categories that need attention and promotion.</p>
              </div>
              <span className="rounded-md bg-red-500 p-2 text-sm font-semibold text-white">Needs focus</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-3xl border border-[#2C3947]/10 bg-[#F8FAFC] p-4 shadow-sm">
                <Monitor size={28} className="text-[#2C3947]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Monitors</h3>
                  <p className="text-sm text-[#556778]">LG and Samsung screens are selling slower.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-[#2C3947]/10 bg-[#F8FAFC] p-4 shadow-sm">
                <Phone size={28} className="text-[#2C3947]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Phones</h3>
                  <p className="text-sm text-[#556778]">Vivo and Infinix need more promotion.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-[#2C3947]/10 bg-[#F8FAFC] p-4 shadow-sm">
                <Camera size={28} className="text-[#2C3947]" />
                <div>
                  <h3 className="font-semibold text-[#2C3947]">Cameras</h3>
                  <p className="text-sm text-[#556778]">Fujifilm and Canon are the slowest sellers.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
        </>
    )
}
export default Track;