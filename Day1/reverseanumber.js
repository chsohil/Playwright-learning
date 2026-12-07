let number = 3876839;
let rev = 0;

while (number > 0) {
    let remainder = number % 10;

    rev = rev * 10 + remainder;

    number = parseInt(number / 10);
}

console.log("Reversed number =", rev);