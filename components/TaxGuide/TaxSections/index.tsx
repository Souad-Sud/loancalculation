
"use client";

import { useState } from "react";

const sections = [
  {
    id: "salary-tax",
    number: "01",
    title: "Tax on Salary",
    subtitle: "Inkomstskatt",
    description:
      "In Sweden, most employees pay income tax on their earnings. The amount depends on factors such as your taxable income, municipality, age, and applicable deductions.",
    topics: [
      {
        title: "Municipal Income Tax (Kommunalskatt)",
        text: "Municipal income tax is paid to the municipality and region where you are registered. The rate varies depending on where you live. It is generally the main part of income tax for most employees.",
      },
      {
        title: "State Income Tax (Statlig inkomstskatt)",
        text: "People whose taxable earned income exceeds a specific annual threshold may also pay state income tax. The threshold is adjusted over time, so check the applicable income year before calculating your tax.",
      },
      {
        title: "Gross Salary and Net Salary",
        text: "Gross salary (bruttolön) is your salary before tax. Net salary (nettolön) is the amount you receive after preliminary tax deductions.",
      },
      {
        title: "Tax Deductions",
        text: "Certain expenses and allowances may affect your final tax. Examples include qualifying work travel expenses and the tax reduction for earned income (jobbskatteavdrag). Eligibility depends on the applicable rules.",
      },
    ],
    exampleTitle: "Example: Gross Salary and Net Salary",
    example:
      "If your gross monthly salary is 35,000 SEK and your preliminary tax deduction is 8,000 SEK, your estimated net salary is 27,000 SEK.",
    note:
      "This is an illustrative calculation, not an official tax calculation. Actual tax depends on your municipality, income year, age, deductions, and other circumstances.",
    link: "https://www.skatteverket.se/",
    linkText: "Swedish Tax Agency",
  },
  {
    id: "property-tax",
    number: "02",
    title: "Tax on Apartments and Property",
    subtitle: "Bostadsskatt",
    description:
      "Owning, renting out, or selling a property in Sweden can have different tax consequences. The rules depend on the type of property and what you do with it.",
    topics: [
      {
        title: "Municipal Property Charge (Kommunal fastighetsavgift)",
        text: "Owners of many residential properties pay an annual municipal property charge. The amount is calculated using the property's tax assessment value and is subject to an annual maximum amount. The applicable amount can change each year.",
      },
      {
        title: "State Property Tax (Statlig fastighetsskatt)",
        text: "Some properties are subject to state property tax instead of the municipal residential property charge. The applicable rules depend on the property classification.",
      },
      {
        title: "Rental Income (Hyresinkomster)",
        text: "If you rent out a private residence and make a taxable surplus, that surplus is generally taxed as capital income at 30%. For qualifying private homes, a general deduction of up to 40,000 SEK per property and certain additional deductions may apply.",
      },
      {
        title: "Selling an Apartment or House",
        text: "If you sell a private residential property at a profit, the effective capital gains tax is generally 22% of the taxable profit. Certain selling costs and qualifying improvement expenses can reduce the calculated profit.",
      },
    ],
    exampleTitle: "Example: Tax When Selling a Home",
    example:
      "Suppose you sell a private residence and your taxable profit after eligible deductions is 200,000 SEK. At a 22% effective tax rate, the capital gains tax would be 44,000 SEK.",
    note:
      "The calculation assumes the property qualifies as a private residence and that the stated profit is already calculated correctly under tax rules.",
    link:
      "https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/individualsandemployees/declaringtaxesforindividuals/howtofileyourtaxreturn/thecontentsoftheincometaxreturn/owningproperty.4.7be5268414bea064694c788.html",
    linkText: "Property taxes and rental income",
  },
  {
    id: "loan-tax",
    number: "03",
    title: "Tax on Loans and Interest",
    subtitle: "Ränteavdrag",
    description:
      "Interest paid on certain loans may qualify for a tax reduction in Sweden. However, the rules changed in 2025 and 2026, especially for loans without collateral.",
    topics: [
      {
        title: "Mortgage Interest",
        text: "Interest on qualifying secured loans, such as mortgages that meet the applicable security and loan-to-value requirements, can qualify for an interest deduction.",
      },
      {
        title: "Unsecured Loans",
        text: "Unsecured personal loans, certain credit-card debts, and other loans without qualifying security are treated differently. For income year 2025, only half of qualifying interest expenses on unsecured loans can be deducted. From income year 2026, no deduction is available for these interest expenses.",
      },
      {
        title: "How the Tax Reduction Works",
        text: "Interest expenses are generally included when calculating a capital deficit. A tax reduction may be available if the conditions are met. The reduction is generally 30% of a capital deficit up to 100,000 SEK and 21% on the portion above that amount, subject to the applicable rules.",
      },
      {
        title: "Keep Track of Interest Payments",
        text: "Check the interest amounts reported by your lender and make sure your tax return reflects the correct loan type. Being personally liable for the loan and having paid the interest are among the relevant conditions.",
      },
    ],
    exampleTitle: "Example: Interest on an Unsecured Loan",
    example:
      "If you paid 10,000 SEK in interest on an unsecured loan during income year 2026, that interest does not qualify for an interest deduction under the new rules.",
    note:
      "The rules differ by income year and loan security. A tax reduction also depends on your overall capital income and expenses.",
    link: "https://www.skatteverket.se/ranteavdrag",
    linkText: "Interest expense deduction rules",
  },
  {
    id: "car-tax",
    number: "04",
    title: "Tax on Cars and Vehicles",
    subtitle: "Bilskatt",
    description:
      "Owning or using a vehicle in Sweden can involve several different taxes and charges. The amount depends on the vehicle, how it is used, and where you drive.",
    topics: [
      {
        title: "Annual Vehicle Tax (Fordonsskatt)",
        text: "Most registered vehicles are subject to vehicle tax. The amount depends on factors such as vehicle type, fuel, emissions, and registration details. Some newer vehicles are subject to higher tax under the bonus-malus system during the relevant period.",
      },
      {
        title: "Company Car Benefit (Bilförmån)",
        text: "If your employer allows you to use a company car privately beyond the limited permitted use, you may receive a taxable car benefit. The benefit value is generally added to your employment income for tax purposes.",
      },
      {
        title: "Congestion Tax (Trängselskatt)",
        text: "Congestion tax applies to vehicles passing certain control points in Stockholm and Gothenburg during specified periods. The charge depends on the location, date, and time.",
      },
      {
        title: "Travel to and from Work",
        text: "You may qualify for a deduction for certain commuting expenses, but specific distance, cost, and other conditions apply. Simply using a car to commute does not automatically make the journey deductible.",
      },
    ],
    exampleTitle: "Example: Company Car Benefit",
    example:
      "If a company car gives you a taxable monthly benefit value of 4,000 SEK, that amount is generally added to your taxable employment income. It is not necessarily a 4,000 SEK tax payment.",
    note:
      "Vehicle tax and company-car benefit values depend on the individual vehicle and applicable tax-year rules.",
    link: "https://www.skatteverket.se/",
    linkText: "Swedish Tax Agency – Vehicle and benefit information",
  },
  {
    id: "family-tax",
    number: "05",
    title: "Tax and Family",
    subtitle: "Familj och skatt",
    description:
      "Having children or changing your family situation can affect your household finances. Some family benefits are tax-free, while other payments are treated as taxable income.",
    topics: [
      {
        title: "Child Allowance (Barnbidrag)",
        text: "Child allowance is a financial benefit paid by the Swedish Social Insurance Agency (Försäkringskassan). It is generally tax-free and is intended to help families with the costs of raising children.",
      },
      {
        title: "Parental Benefit (Föräldrapenning)",
        text: "Parental benefit is paid when eligible parents take time off work to care for a child. Unlike child allowance, parental benefit is taxable income.",
      },
      {
        title: "Housing Allowance (Bostadsbidrag)",
        text: "Eligible households, including some families with children, may qualify for housing allowance depending on factors such as household income, housing costs, and family circumstances. It is administered by Försäkringskassan.",
      },
      {
        title: "Household Income and Tax",
        text: "A change in employment, parental leave, or household circumstances can affect your income and benefits. Make sure your preliminary tax and benefit information reflects your current situation.",
      },
    ],
    exampleTitle: "Example: Parental Benefit",
    example:
      "If you receive parental benefit while taking parental leave, the benefit is taxable. The amount paid after tax depends on your benefit level and tax withholding.",
    note:
      "Eligibility and payment amounts depend on individual circumstances. Försäkringskassan administers many family benefits, while Skatteverket handles income taxation.",
    link: "https://www.forsakringskassan.se/english",
    linkText: "Swedish Social Insurance Agency",
  },
];

export default function TaxSections() {
  const [activeSections, setActiveSections] = useState<string[]>([]);

  const toggleSection = (id: string) => {
    setActiveSections((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12 sm:px-8 md:py-16">
      {sections.map((section) => {
        const isOpen = activeSections.includes(section.id);

        return (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#111c2e] p-6 sm:p-8"
          >
            <span className="text-sm font-semibold text-cyan-400">
              {section.number} / {section.subtitle}
            </span>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {section.title}
            </h2>

            <p className="mt-4 max-w-3xl leading-8 text-gray-400">
              {section.description}
            </p>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {section.topics.map((topic) => (
                <article
                  key={topic.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="font-semibold text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {topic.text}
                  </p>
                </article>
              ))}
            </div>

            {isOpen && (
              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <h3 className="font-semibold text-cyan-400">
                  {section.exampleTitle}
                </h3>

                <p className="mt-3 leading-7 text-gray-300">
                  {section.example}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {section.note}
                </p>

                <a
                  href={section.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  {section.linkText} ↗
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => toggleSection(section.id)}
              aria-expanded={isOpen}
              className="mt-6 rounded-xl border border-cyan-500/40 px-5 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
            >
              {isOpen ? "Show less ↑" : "See calculation example and more ↓"}
            </button>
          </section>
        );
      })}
    </div>
  );
}
