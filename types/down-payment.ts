
export type DownPaymentInputsProps = {
  price: number;
  percentage: number;
  onPriceChange: (value: number) => void;
  onPercentageChange: (value: number) => void;
};

export type DownPaymentResultsProps = {
  price: number;
  percentage: number;
  deposit: number;
  mortgage: number;
  mortgagePercentage: number;
  money: (value: number) => string;
};

export type SaveDownPaymentProps = {
  saving: boolean;
  saved: boolean;
  error: string;
  onSave: () => void;
};
