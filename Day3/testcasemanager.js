class TestCase {
    constructor(testName, status, duration) {
        this.testName = testName;
        this.status = status;
        this.duration = duration;
    }

    executeTest() {
        console.log("Executing:", this.testName);
    }

    displayResult() {
        console.log("Test Name:", this.testName);
        console.log("Status:", this.status);
        console.log("Duration:", this.duration, "seconds");
        console.log("----------------------");
    }
}

// Create test case objects

const test1 = new TestCase("Login Test", "Passed", 5);

const test2 = new TestCase("Cart Test", "Failed", 8);

const test3 = new TestCase("Checkout Test", "Passed", 10);

// Execute tests

test1.executeTest();
test2.executeTest();
test3.executeTest();

// Display test results

test1.displayResult();
test2.displayResult();
test3.displayResult();