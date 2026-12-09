let products = [
    { name: "Sohil", price: 8899, item: "Shoe" },
    { name: "Rahul", price: 1500, item: "Watch" },
    { name: "kathik", price: 1200, item: "Bag" },
    { name: "John", price: 2500, item: "Shirt" }
];

let firstproduct =  products.find(function(product){

       return product.price<2000;
})
console.log(firstproduct)