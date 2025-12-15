class Student {
    #grade;

    constructor(name, grade) {
        this.name = name;
        this.#grade = grade;
    }

    get grade() {
        return this.#grade;
    }

    set grade(value) {
        if (value >= 1 && value <= 10) {
            this.#grade = value;
        } else {
            console.log("Ungültige Note");
        }
    }

    showInfo() {
        console.log(`${this.name} hat die Note ${this.#grade}`);
    }
}

export default Student;
