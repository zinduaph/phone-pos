

const Consumer = () => {

     const customers = [
        {
            id: 1,
            name: 'Lucas Smith',
            email: 'lucas@gmail.com',
            purchases: 'iPhone 14 Pro Max',
            totalspent: 'Ksh 90,000',
            lastpurchaseDate: '2026-02-12'
        },
        {
            id: 2,
            name: 'Mary Jane',
            email: 'mary@gmail.com',
            purchases: 'MacBook Pro 16-inch, Sony Headphones',
            totalspent: 'Ksh 200,000',
            lastpurchaseDate: '2026-02-08'
        },
        {
            id: 3,
            name: 'John Kibe',
            email: 'kibet@gmail.com',
            purchases: 'iPad Pro 12.9-inch, Samsung S25 Ultra',
            totalspent: 'Ksh 150,000',
            lastpurchaseDate: '2026-03-01'
        },
        {
            id: 4,
            name: 'Wicklif Onyango',
            email: 'onyango@gmail.com',
            purchases: 'Samsung Monitor 15"',
            totalspent: 'Ksh 35,000',
            lastpurchaseDate: '2026-03-04'
        },
        {
            id: 5,
            name: 'Jane Njoki',
            email: 'njoki@gmail.com',
            purchases: 'Samsung A35',
            totalspent: 'Ksh 26,000',
            lastpurchaseDate: '2026-03-04'
        }
    ]
    return (
        <>
        <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
            <div className="mx-auto max-w-6xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Customer dashboard</p>
                        <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Customer purchase records</h1>
                    </div>
                    <p className="max-w-2xl text-sm text-[#556778] md:text-base">
                        Review customer spending and purchase history at a glance. Each record is styled to match the app’s blue/neutral theme.
                    </p>
                </div>

                <div className="overflow-hidden rounded-[28px] border border-[#2C3947]/10 bg-[#F4F7FA]">
                    <div className="hidden grid-cols-5 gap-4 border-b border-[#2C3947]/10 px-6 py-4 text-sm font-semibold text-[#2C3947] uppercase tracking-[0.2em] text-[#556778] md:grid">
                        <span>Name</span>
                        <span>Email</span>
                        <span>Purchases</span>
                        <span>Total spent</span>
                        <span>Last purchase</span>
                    </div>

                    <div className="space-y-3 px-4 py-5 md:px-6">
                        {customers.map((customer) => (
                            <div key={customer.id} className="rounded-[24px] border border-[#2C3947]/10 bg-white p-4 shadow-sm transition hover:border-[#547A95]/30 md:grid md:grid-cols-5 md:items-center md:gap-4">
                                <div className="space-y-1">
                                    <p className="font-semibold text-[#2C3947]">{customer.name}</p>
                                    <p className="text-sm text-[#556778] md:hidden">{customer.email}</p>
                                </div>
                                <p className="hidden text-sm text-[#556778] md:block">{customer.email}</p>
                                <p className="text-sm text-[#2C3947] md:text-base">{customer.purchases}</p>
                                <p className="text-sm font-semibold text-[#547A95]">{customer.totalspent}</p>
                                <p className="text-sm bg-[#EFE3CA]  text-[#556778]">{customer.lastpurchaseDate}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default Consumer;