import BankCard from "../BankCard";

type Bank = {
  name: string;
  rate: number;
};

type BankListProps = {
  banks: Bank[];
  loan: number;
  onRateChange: (index: number, rate: number) => void;
};

export default function BankList({ banks, loan, onRateChange }: BankListProps) {
  return (
    <div className="space-y-4">
      {banks.map((bank, index) => (
        <BankCard
          key={bank.name}
          name={bank.name}
          rate={bank.rate}
          loan={loan}
          onRateChange={(rate) => onRateChange(index, rate)}
        />
      ))}
    </div>
  );
}
