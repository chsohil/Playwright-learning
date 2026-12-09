class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    // Create your method here
    calculatesalary()
    {
        return this.salary *12
    }
}

const emp1 = new Employee("Sohil", 30000);
let annualsal = emp1.calculatesalary()
console.log(annualsal)