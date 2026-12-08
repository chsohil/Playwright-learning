let products = ["macbook", "lenovo", "asus", "hp", "samsung", "dell", "macbook"];

let count = 0;

for (let i = 0; i < products.length; i++) {
    if (products[i] === "macbook") {
        count++;
    }
}

console.log("macbook appears", count, "times");