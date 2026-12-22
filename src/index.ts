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


class BankAccount {

  constructor(
    public accountNumber: number,
    private balance: number, 
    public accountHolder: string, 
    public accountType: AccountType, 
    public status: AccountStatus) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this.balance = 0;
    this.accountType = accountType;
    this.status = "Active";
  }

  deposit(amount: number): void{
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    this.balance += amount;
  }

  withdraw(amount: number): void{
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be greater than zero.");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds for withdrawal.");
    }
    this.balance -= amount;
  }
}