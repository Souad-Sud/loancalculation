
"use client";

const taxSections = [
  { id: "salary-tax", number: "01", name: "Salary Tax" },
  { id: "property-tax", number: "02", name: "Apartments" },
  { id: "loan-tax", number: "03", name: "Loans" },
  { id: "car-tax", number: "04", name: "Cars" },
  { id: "family-tax", number: "05", name: "Family" },
];

const TaxNavigation = () => {
  return (
    <section className="w-full px-5 py-12 text-center text-white sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Introduction */}
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Your Financial Guide
          </span>

          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Understanding Taxes in Sweden
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
            A practical guide to understanding how taxes affect your salary,
            apartments, loans, cars, and family life in Sweden.
          </p>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Swedish tax guide sections"
          className="mt-10"
        >
          <ul className="flex flex-wrap justify-center gap-3">
            {taxSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <span className="text-xs font-semibold text-cyan-400">
                    {section.number}
                  </span>

                  <span className="text-sm font-medium text-gray-200 transition-colors group-hover:text-white">
                    {section.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </section>
  );
};

export default TaxNavigation;
