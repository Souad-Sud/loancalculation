const LoanGuide = () => {
    return(
        <section>
            <h1 className="text-2xl font-bold">Guide categories</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"></div>
                <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6">
              
                    <h2 className="text-lg font-semibold">Buying a Home</h2>
                    <p className="text-neutral-400 mt-2">Learn about the process of buying a home, including tips for first-time buyers.</p>
                </div>
                   <div className="bg-[#12101B] border border-white/10 rounded-2xl p-6">
                    <h2 className="text-lg font-semibold">Buying a Home</h2>
                    <p className="text-neutral-400 mt-2">Learn about the process of buying a home, including tips for first-time buyers.</p>
                </div>
        </section>
    )
}
export default LoanGuide;