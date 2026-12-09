let numbers = [10, 20, 30, 40, 50];

let total = numbers.reduce(function(sum,price){
   return sum+price
},0);

console.log(total)