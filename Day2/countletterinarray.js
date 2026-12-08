let cars = ["BMW","Ferrari","Porsche","lambo","bsdjbsjdaaaaa"]
let count = 0
for(let i=0; i<cars.length;i++)
{
    if(cars[i].includes("a"))
    {
        count++
    }
}
console.log("a repeated this many times",count)