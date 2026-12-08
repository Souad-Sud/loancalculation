import { GuideCategory } from "@/types/financial-guidetype";

export const guideCategories: GuideCategory[] = [
  {
    id: "house-loan",
    title: "🏡 House Loan Guide",
    description: "Learn how to finance buying a home.",
    image: "/houses/house1.jpg",
    slug: "house-loan",
    topics: [
      "How mortgages work",
      "Down payment in Sweden",
      "Interest rates",
      "Amortization requirements",
      "Calculate monthly mortgage costs",
    ],
  },
  {
    id: "car-loan",
    title: "🚗 Car Loan Guide",
    description: "Understand financing a new or used car.",
    image: "/car.jpg",
    slug: "car-loan",
    topics: [
      "Car loans vs leasing",
      "Loan duration",
      "Interest and monthly payments",
      "Total cost of owning a car",
      "How much car can I afford?",
    ],
  },
  {
    id: "personal-loan",
    title: "💰 Personal Loan Guide",
    description: "Understand unsecured loans and borrowing.",
    image: "/images/guides/personal-loan.jpg",
    slug: "personal-loan",
    topics: [
      "Personal loans",
      "Credit score and creditworthiness",
      "Compare lenders",
      "Avoid excessive debt",
    ],
  },
  {
    id: "financial-planning",
    title: "📊 Financial Planning",
    description: "Plan your finances before borrowing.",
    image: "/images/guides/financial-planning.jpg",
    slug: "financial-planning",
    topics: [
      "Monthly budget",
      "Emergency fund",
      "Debt-to-income ratio",
      "Financial planning for retirement",
    ],
  },
];
