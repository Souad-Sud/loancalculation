import { CubeFace } from "@/types/cubeanimation";

export const faces: readonly CubeFace[] = [
  {
    side: "front",
    number: "01",
    title: "LOAN AMOUNT",
    value: "€25,000",
    description: "Your borrowing power",
    symbol: "€",
  },
  {
    side: "back",
    number: "02",
    title: "INTEREST RATE",
    value: "4.5%",
    description: "Annual interest rate",
    symbol: "%",
  },
  {
    side: "right",
    number: "03",
    title: "MONTHLY PAYMENT",
    value: "$485.32",
    description: "Estimated repayment",
    symbol: "$",
  },
  {
    side: "left",
    number: "04",
    title: "TAX ESTIMATE",
    value: "£1,250",
    description: "Illustrative tax amount",
    symbol: "£",
  },
  {
    side: "top",
    number: "05",
    title: "GLOBAL CURRENCY",
    value: "$ € £ ¥",
    description: "Money around the world",
    symbol: "↗",
  },
  {
    side: "bottom",
    number: "06",
    title: "MATH FORMULA",
    value: "P × r × t",
    description: "Simple interest formula",
    symbol: "∑",
  },
] as const;
