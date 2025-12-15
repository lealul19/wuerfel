class Person {
    constructor(name) {
        this.name = name;
        this.accounts = [];
    }

    addAccount(account) {
        this.accounts.push(account);
    }

    getTotalBalance() {
        return this.accounts.reduce((sum, acc) => sum + acc.getBalance(), 0);
    }
}

module.exports = Person;
