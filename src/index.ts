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
    public status: AccountStatus = "Active") {
    if (balance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
  }

  getBalance(): number {
    return this.balance;
  }

  deposit(amount: number): void{
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    if (this.status !== "Active") {
      throw new Error("Cannot deposit to an account that is not active.");
    }
    this.balance += amount;
  }

  withdraw(amount: number): void{
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be greater than zero.");
    }
    if (this.status !== "Active") {
      throw new Error("Cannot withdraw from an account that is not active.");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds for withdrawal.");
    }
    this.balance -= amount;
  }
}

const emanAccount = new BankAccount(123456, 1000, "Eman", "Savings");

emanAccount.deposit(500);
emanAccount.withdraw(200);
// emanAccount.withdraw(5000);

console.log(`Account Number: ${emanAccount.getBalance()}`);