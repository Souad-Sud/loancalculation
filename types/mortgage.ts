export type MortgageInputsProps = {
  price: number;
  depositPercentage: number;
  interest: number;
  years: number;
  onPriceChange: (value: number) => void;
  onDepositChange: (value: number) => void;
  onInterestChange: (value: number) => void;
  onYearsChange: (value: number) => void;
};

export type RetirementPlanningProps = {
  age: number;
  retirementAge: number;
  yearsUntilRetirement: number;
  payoffAge: number;
  remainingBalance: number;
  validAge: boolean;
  onAgeChange: (value: number) => void;
  onRetirementAgeChange: (value: number) => void;
  money: (value: number) => string;
};

export type MortgageSummaryProps = {
  loan: number;
  monthlyPayment: number;
  monthlyInterest: number;
  monthlyPrincipal: number;
  money: (value: number) => string;
};