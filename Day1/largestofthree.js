let a = 8;
let b = 21;
let c = 34;

if (a === b && b === c) {
    console.log("All three numbers are equal");
}
else if (a === b && a > c) {
    console.log("A and B are equal and greatest");
}
else if (a === c && a > b) {
    console.log("A and C are equal and greatest");
}
else if (b === c && b > a) {
    console.log("B and C are equal and greatest");
}
else if (a > b && a > c) {
    console.log("A is greatest");
}
else if (b > a && b > c) {
    console.log("B is greatest");
}
else {
    console.log("C is greatest");
}