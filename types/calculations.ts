export type DownPayment = {
  id: string;
  property_price: number;
  deposit_percentage: number;
  deposit_amount: number;
  mortgage_amount: number;
  mortgage_percentage: number;
  created_at: string;
};

export type Mortgage = {
  id: string;
  property_price: number;
  deposit: number;
  interest_rate: number;
  loan_period_years: number;
  current_age: number;
  retirement_age: number;
  total_mortgage: number;
  monthly_payment: number;
  payoff_age: number;
  remaining_balance_at_retirement: number;
  created_at: string;
};

// EditType : this TypeScript type  tells the Profile component which calculation the user is currently editing. That can be three possible values
// DownPayment or Mortgage

 
export type EditType =
  | { type: "down"; item: DownPayment }
  | { type: "mortgage"; item: Mortgage };