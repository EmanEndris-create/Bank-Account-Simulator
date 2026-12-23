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

// const firstDeposit: Transaction ={
//   id: 1,
//   type: "Deposit",
//   amount: 1000,
//   date: new Date(),
//   description: "Initial deposit"
// };

// const secondTransaction: Transaction = {
//   id: 2,
//   type: "Withdrawal",
//   amount: 250,
//   date: new Date(),
//   description: "Cash withdrawal"
// }

// console.log(firstDeposit);
// console.log(secondTransaction);


abstract class BankAccount {

  constructor(
  public accountNumber: number,
  private _balance: number, 
  public accountHolder: string, 
  public accountType: AccountType, 
  public status: AccountStatus = "Active",
  private transactions: Transaction[] = []) {
    if (_balance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
  }

  get balance(): number {
    return this._balance;
  }

  deposit(amount: number): void{
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    if (this.status !== "Active") {
      throw new Error("Cannot deposit to an account that is not active.");
    }
    this._balance += amount;

    this.transactions.push({
      id: this.transactions.length + 1,
      type: "Deposit",
      amount: amount,
      date: new Date(),
      description: `Deposit of ${amount} ETB`
    });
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
    this._balance -= amount;
    this.transactions.push({
      id: this.transactions.length + 1,
      type: "Withdrawal",
      amount: amount,
      date: new Date(),
      description: `Withdrawal of ${amount} ETB`
    });
  }

  displayTransactions(): void {
    console.log(`Transaction History for Account Number: ${this.accountNumber}`);
    this.transactions.forEach(transaction => {
      console.log(`ID: ${transaction.id}, Type: ${transaction.type}, Amount: ${transaction.amount} ETB, Date: ${transaction.date.toLocaleString()}, Description: ${transaction.description}`);
    });
  }

  transfer(amount: number, receiver: BankAccount): void {
    if (amount <= 0) {
      throw new Error("Transfer amount must be greater than zero.");
    }
    if (this.status !== "Active" || receiver.status !== "Active") {
      throw new Error("Both accounts must be active to perform a transfer.");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds for transfer.");
    }
    if(receiver === this) {
      throw new Error("Cannot transfer to the same account.");
    }
    
    this._balance -= amount;
    receiver._balance += amount;

    this.transactions.push({
      id: this.transactions.length + 1,
      type: "Transfer",
      amount: amount,
      date: new Date(),
      description: `Transfer of ${amount} ETB to account number ${receiver.accountNumber}`
    });
    
    receiver.transactions.push({
      id: receiver.transactions.length + 1,
      type: "Transfer",
      amount: amount,
      date: new Date(),
      description: `Received transfer of ${amount} ETB from account number ${this.accountNumber}`
    });
  }

  abstract calculateInterest(): number;
}

// const emanAccount = new BankAccount(123456, 6300, "Eman", "Savings");

// emanAccount.deposit(500);
// emanAccount.withdraw(200);
// emanAccount.deposit(5000);
// emanAccount.displayTransactions();

// console.log(`Account Number: ${emanAccount.accountNumber}`);
// console.log(`Account Balance: ${emanAccount.balance} ETB`);

// const saraAccount = new BankAccount(
//     123457,
//     2000,
//     "Sara",
//     "Current"
// );

// try {
//     emanAccount.transfer(100000, saraAccount);
// } catch (error) {
//     console.log((error as Error).message);
// }

// console.log("Eman's balance:", emanAccount.balance);
// console.log("Sara's balance:", saraAccount.balance);

// emanAccount.displayTransactions();
// saraAccount.displayTransactions();


class SavingsAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, accountHolder: string) {
    super(accountNumber, balance, accountHolder, "Savings");
  }

  override calculateInterest(): number {
    const interestRate = 0.05;
    return this.balance * interestRate;
  }
}

class CurrentAccount extends BankAccount {
  constructor(accountNumber: number, balance: number, accountHolder: string) {
    super(accountNumber, balance, accountHolder, "Current");
  }

  override calculateInterest(): number {
    return 0;
  }
}

const emanSavings = new SavingsAccount(123456, 5000, "Eman");
const saraCurrent = new CurrentAccount(123457, 3000, "Sara");

const accounts: BankAccount[] = [emanSavings, saraCurrent];

for (const account of accounts) {
  console.log(`Account Number: ${account.accountNumber}`);
  console.log(`Account Holder: ${account.accountHolder}`);
  console.log(`Account Type: ${account.accountType}`);
  console.log(`Account Balance: ${account.balance} ETB`);
  console.log(`Interest Earned: ${account.calculateInterest()} ETB`);
  console.log('---------------------------');
}

// console.log(emanSavings.accountType); // Savings
// console.log(saraCurrent.accountType); // Current

// emanSavings.deposit(1000);
// saraCurrent.withdraw(500);

// console.log(emanSavings.balance); // 6000
// console.log(saraCurrent.balance); // 2500

console.log(emanSavings.calculateInterest()); // 250
console.log(saraCurrent.calculateInterest()); // 0