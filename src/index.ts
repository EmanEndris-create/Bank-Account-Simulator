type AccountType = "Savings"  | "Current";
type TransactionType = "Deposit" | "Withdrawal" | "Transfer";
type AccountStatus = "Active" | "Frozen" | "Closed";

interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  date: Date;
  description: string;
}

const firstDeposit: Transaction ={
  id: 1,
  type: "Deposit",
  amount: 1000,
  date: new Date(),
  description: "Initial deposit"
};

const secondTransaction: Transaction = {
  id: 2,
  type: "Withdrawal",
  amount: 250,
  date: new Date(),
  description: "Cash withdrawal"
}

console.log(firstDeposit);
console.log(secondTransaction);


