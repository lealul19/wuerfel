const Account = require('./account.js');
const Person = require('./person.js');

class Bank {
    constructor(name) {
        this.name = name;
        this.accounts = [];
    }

    createAccount(person) {
        const accountNumber = 'ACC' + (this.accounts.length + 1).toString().padStart(4, '0');
        const account = new Account(person, accountNumber);
        this.accounts.push(account);
        person.addAccount(account);
        return account;
    }

    transfer(fromAcc, toAcc, amount) {
        if (fromAcc.withdraw(amount)) {
            toAcc.deposit(amount);
            console.log(`Transfer von ${amount}€ von ${fromAcc.accountNumber} zu ${toAcc.accountNumber} erfolgreich.`);
        } else {
            console.log("Transfer fehlgeschlagen: Nicht genügend Guthaben.");
        }
    }
}

// Testcode 
const bank = new Bank("Sparkasse");

const alice = new Person("Alice");
const bob = new Person("Bob");

const aliceAcc1 = bank.createAccount(alice);
const aliceAcc2 = bank.createAccount(alice);
const bobAcc = bank.createAccount(bob);

aliceAcc1.deposit(1000);
aliceAcc2.deposit(500);

bank.transfer(aliceAcc1, bobAcc, 300);

console.log(`Alices Gesamtguthaben: ${alice.getTotalBalance()}€`);
console.log(`Bobs Kontostand: ${bobAcc.getBalance()}€`);
