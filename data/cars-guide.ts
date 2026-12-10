import { CarGuide } from "@/types/carguide";


export const carGuides: Record<string, CarGuide> = {
  "sedan-cars": {
    title: "Sedan Cars: Buying & Financing Guide",
    description:
      "Explore sedan features, ownership expenses, and financing options.",
    image: "/car-1.jpg",
    overview:
      "Sedans are popular passenger vehicles designed for comfortable everyday driving.",
    features: [
      "Fuel efficiency",
      "Passenger comfort",
      "Safety features",
      "Storage space",
    ],
    costs: [
      "Purchase price",
      "Fuel expenses",
      "Insurance",
      "Maintenance",
    ],
    financing: [
      "Compare auto loan rates",
      "Choose a down payment",
      "Compare loan terms",
      "Estimate monthly payments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },

  "suvs-family-cars": {
    title: "SUVs & Family Cars: Buying & Financing Guide",
    description:
      "Explore spacious SUVs, family-friendly features, ownership costs, and financing options.",
    image: "/car-2.jpg",
    overview:
      "SUVs and family cars offer extra passenger space, storage, and versatility for everyday driving and family trips.",
    features: [
      "Passenger and cargo space",
      "Safety and driver assistance",
      "Fuel efficiency",
      "Seating capacity",
    ],
    costs: [
      "Vehicle purchase price",
      "Fuel expenses",
      "Insurance",
      "Maintenance",
    ],
    financing: [
      "Compare SUV loan rates",
      "Choose an affordable down payment",
      "Compare loan terms",
      "Estimate monthly repayments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },

  "electric-cars": {
    title: "Electric Cars: Buying & Financing Guide",
    description:
      "Discover electric vehicles, charging costs, ownership expenses, and financing options.",
    image: "/car-3.jpg",
    overview:
      "Electric cars use rechargeable batteries instead of traditional gasoline engines. They offer an alternative way to travel with different ownership and running costs.",
    features: [
      "Battery range",
      "Charging options",
      "Driving performance",
      "Battery warranty",
    ],
    costs: [
      "Vehicle purchase price",
      "Charging expenses",
      "Insurance",
      "Battery and maintenance costs",
    ],
    financing: [
      "Compare electric car loan rates",
      "Explore available incentives",
      "Choose a down payment",
      "Estimate monthly repayments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },

  "sports-cars": {
    title: "Sports Cars: Buying & Financing Guide",
    description:
      "Explore sports car features, performance, ownership costs, and financing options.",
    image: "/car-4.jpg",
    overview:
      "Sports cars are designed to deliver responsive handling, strong performance, and an engaging driving experience.",
    features: [
      "Engine performance",
      "Handling and suspension",
      "Interior and technology",
      "Safety features",
    ],
    costs: [
      "Vehicle purchase price",
      "Fuel expenses",
      "Insurance premiums",
      "Maintenance and repairs",
    ],
    financing: [
      "Compare sports car loan rates",
      "Consider insurance expenses",
      "Choose a suitable down payment",
      "Calculate monthly repayments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },

  "pickup-trucks": {
    title: "Pickup Trucks: Buying & Financing Guide",
    description:
      "Learn about pickup truck features, towing capacity, ownership expenses, and financing.",
    image: "/car-5.jpg",
    overview:
      "Pickup trucks are versatile vehicles designed for transporting cargo, towing equipment, and everyday driving.",
    features: [
      "Towing capacity",
      "Payload capacity",
      "Cabin and cargo space",
      "Four-wheel drive options",
    ],
    costs: [
      "Vehicle purchase price",
      "Fuel expenses",
      "Insurance",
      "Maintenance and repairs",
    ],
    financing: [
      "Compare pickup truck loans",
      "Consider business or personal use",
      "Choose a down payment",
      "Estimate monthly repayments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },

  "used-cars": {
    title: "Used Cars: Buying & Financing Guide",
    description:
      "Discover how to choose a reliable used car, evaluate its costs, and explore financing options.",
    image: "/car-6.jpg",
    overview:
      "Used cars can offer an affordable alternative to buying new vehicles. Researching the vehicle's condition and history is important before purchasing.",
    features: [
      "Vehicle history",
      "Mileage and condition",
      "Service records",
      "Safety and reliability",
    ],
    costs: [
      "Purchase price",
      "Inspection expenses",
      "Insurance",
      "Maintenance and repairs",
    ],
    financing: [
      "Compare used car loan rates",
      "Check vehicle eligibility",
      "Choose a down payment",
      "Calculate monthly repayments",
    ],
    calculatorLink: "/financial-guide/auto-loan-calculator",
  },
};
