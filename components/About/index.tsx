
export default function AboutContent() {
  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">

     
        <section className="mb-16 text-center">
   

          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            About <span className="text-cyan-400">Us</span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-400">
            Welcome to our platform, where financial information and tools
            are made easier to understand.
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-400">
            Our goal is to help individuals make more informed financial
            decisions by providing accessible guides, practical examples,
            and useful financial calculators.
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-400">
            Whether you are exploring loan options, learning about
            insurance, understanding taxes, or planning your finances,
            we aim to provide clear and helpful information to support
            your journey.
          </p>
        </section>

        {/* Our Mission */}
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#111c2e] p-8 md:p-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-3xl text-cyan-400">◎</span>
            <h2 className="text-2xl font-bold">Our Mission</h2>
          </div>

          <p className="leading-8 text-gray-400">
            We believe that understanding personal finance should not
            be complicated. Our mission is to make financial knowledge
            more accessible and help people feel more confident when
            managing their money.
          </p>
        </section>

        {/* What We Offer */}
        <section className="mb-10">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">
              What We <span className="text-cyan-400">Offer</span>
            </h2>
            <p className="mt-3 text-gray-400">
              Explore the financial resources available on our platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "▦",
                title: "Financial Calculators",
                description:
                  "Tools to help estimate costs, payments, and financial outcomes.",
              },
              {
                icon: "↗",
                title: "Loan Guides",
                description:
                  "Helpful information about borrowing, loans, and financing.",
              },
              {
                icon: "⌂",
                title: "Insurance Information",
                description:
                  "Learn about insurance coverage, premiums, and costs.",
              },
              {
                icon: "%",
                title: "Tax Guides",
                description:
                  "Understand taxes through clear explanations and practical examples.",
              },
              {
                icon: "◇",
                title: "Financial Education",
                description:
                  "Learn about financial risks, planning, and money management.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#111c2e] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
                  {item.icon}
                </div>

                <h3 className="mb-3 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Commitment */}
        <section className="mb-10 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-[#111c2e] p-8 md:p-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-3xl text-cyan-400">✓</span>
            <h2 className="text-2xl font-bold">Our Commitment</h2>
          </div>

          <p className="leading-8 text-gray-300">
            We aim to provide clear, accessible, and useful financial
            information. Our calculators provide estimates for educational
            purposes, and actual financial outcomes may vary depending on
            individual circumstances and applicable terms.
          </p>
        </section>

        {/* Closing */}
        <section className="py-10 text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">
            Thank You for Visiting!
          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-gray-400">
            We appreciate your visit and hope our financial resources
            help you make more informed decisions about your future.
          </p>
        </section>

      </div>
    </main>
  );
}
