import { useState, useEffect } from "react";
import { backendUrl } from "../App";
import toast from "react-hot-toast";

const initialSalesData = [
    {
      date: "2026-04-01",
      items: [
        { category: "Phone", product: "iPhone 14", unitsSold: 12, revenue: 144000 },
        { category: "Laptop", product: "MacBook Air M2", unitsSold: 5, revenue: 325000 },
        { category: "Monitor", product: "Samsung 24-inch", unitsSold: 7, revenue: 84000 },
      ],
      totalRevenue: 553000,
    },
    {
      date: "2026-04-02",
      items: [
        { category: "Tablet", product: "iPad Pro", unitsSold: 6, revenue: 180000 },
        { category: "Laptop", product: "HP Pavilion", unitsSold: 4, revenue: 200000 },
        { category: "Camera", product: "Canon EOS M50", unitsSold: 3, revenue: 150000 },
      ],
      totalRevenue: 530000,
    },
    {
      date: "2026-04-03",
      items: [
        { category: "Phone", product: "Samsung Galaxy S23", unitsSold: 10, revenue: 120000 },
        { category: "Monitor", product: "LG UltraWide", unitsSold: 5, revenue: 125000 },
        { category: "Laptop", product: "MacBook Pro M3", unitsSold: 3, revenue: 450000 },
      ],
      totalRevenue: 695000,
    },
    {
      date: "2026-04-04",
      items: [
        { category: "Tablet", product: "iPad Air", unitsSold: 8, revenue: 200000 },
        { category: "Camera", product: "Sony Alpha a6400", unitsSold: 2, revenue: 160000 },
        { category: "Laptop", product: "HP Envy", unitsSold: 3, revenue: 210000 },
      ],
      totalRevenue: 570000,
    },
    {
      date: "2026-04-05",
      items: [
        { category: "Phone", product: "Tecno Camon 20", unitsSold: 15, revenue: 90000 },
        { category: "Monitor", product: "Dell 27-inch", unitsSold: 6, revenue: 150000 },
        { category: "Laptop", product: "MacBook Air M1", unitsSold: 4, revenue: 240000 },
      ],
      totalRevenue: 480000,
    },
    {
      date: "2026-04-06",
      items: [
        { category: "Tablet", product: "iPad Mini", unitsSold: 5, revenue: 125000 },
        { category: "Camera", product: "Nikon D3500", unitsSold: 4, revenue: 180000 },
        { category: "Laptop", product: "HP EliteBook", unitsSold: 2, revenue: 160000 },
      ],
      totalRevenue: 465000,
    },
    {
      date: "2026-04-07",
      items: [
        { category: "Phone", product: "iPhone 13", unitsSold: 9, revenue: 99000 },
        { category: "Monitor", product: "Asus Gaming Monitor", unitsSold: 5, revenue: 175000 },
        { category: "Laptop", product: "MacBook Pro M2", unitsSold: 3, revenue: 420000 },
      ],
      totalRevenue: 694000,
    },
  ];

const Total = () => {
  const [salesData, setSalesData] = useState(initialSalesData);
  const [revenueData, setRevenueData] = useState([]);

  const getTolalSales = async () => {

    try {
      const response = await fetch(`${backendUrl}/api/sale/getTotalRevenue`)
    const data = await response.json()
    if(data.success){
      setSalesData(data.sales)
      toast.success(data.message)
    
    } else {
      toast.error(data.message || 'failed to fetch sales data')
    }
    } catch (error) {
      toast.error('An error occurred while fetching sales data.')
    }
    

  }
  const getTotalRevenue = async () => {
    const response = await fetch(`${backendUrl}/api/sale/getTotalRevenue`)
    const data = await response.json()
    if(data.success){
      setRevenueData(data.revenue)
      toast.success(data.message)
    } else {
      toast.error(data.message || 'failed to fetch revenue data')
    }
  }

  useEffect(() => {
    getTolalSales();
    getTotalRevenue();
  }, []);

    return (
        <>
         <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Total sales</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Weekly sales overview</h1>
          </div>
          <p className="max-w-2xl text-sm text-[#556778] md:text-base">
            Explore daily sales breakdowns with category totals and revenue summaries, styled in the app’s blue/neutral theme.
          </p>
        </div>

        <div className="space-y-6">
          {salesData.map((day) => (
            <div key={day.date} className="overflow-hidden rounded-[28px] border border-[#2C3947]/10 bg-[#F4F7FA] shadow-sm">
              <div className="flex flex-col gap-4 border-b border-[#2C3947]/10 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-[#547A95]">{day.date}</p>
                  <h2 className="mt-2 text-xl font-semibold text-[#2C3947]">Daily revenue</h2>
                </div>
                <div className="rounded-3xl bg-white px-4 py-3 text-sm font-semibold text-[#547A95] shadow-[0_10px_35px_rgba(84,122,149,0.08)]">
                  Total: Ksh {day.totalRevenue.toLocaleString()}
                </div>
              </div>

              <div className="space-y-3 p-5 md:p-6">
                <div className="grid gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#556778] md:grid-cols-4 md:px-2">
                  <span>Category</span>
                  <span>Product</span>
                  <span>Units sold</span>
                  <span>Revenue</span>
                </div>
                {day.items.map((item, index) => (
                  <div key={`${day.date}-${item.product}-${index}`} className="grid gap-3 rounded-3xl border border-[#2C3947]/10 bg-white p-4 text-sm text-[#2C3947] shadow-sm md:grid-cols-4 md:items-center md:px-2">
                    <span className="font-semibold text-[#2C3947]">{item.category}</span>
                    <span className="text-[#556778]">{item.product}</span>
                    <span className="text-[#547A95]">{item.unitsSold}</span>
                    <span className="font-semibold text-[#2C3947]">Ksh {item.revenue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
    )
}
export default Total;