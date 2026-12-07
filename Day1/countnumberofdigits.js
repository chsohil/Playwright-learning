let number = 573389
let count = 0

while(number>0)
{
    number = parseInt(number/10)
    count++
}

console.log(count);