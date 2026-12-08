let cars = ["BMW","Ferrari","Porsche","lambo","bsdjbsjdaaaaa"]

let count=0;

for(let i=0; i<cars.length; i++)
{
    for(let j=0;j<cars[i].length; j++)
    {
        if(cars[i][j]==="a")
        {
            count++
        }
    }
}
console.log("occurrence of character",count)