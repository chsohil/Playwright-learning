let percentage = 78;

if (percentage < 0 || percentage > 100) {
    console.log("Invalid marks");
}
else if (percentage >= 90) {
    console.log("Grade is A");
}
else if (percentage >= 75) {
    console.log("Grade is B");
}
else if (percentage >= 60) {
    console.log("Grade is C");
}
else if (percentage >= 35) {
    console.log("Grade is D");
}
else {
    console.log("Fail");
}