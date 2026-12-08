let message = "banana"
let counted = ""

for(let i=0; i<message.length; i++)
{
    if(counted.includes(message[i]))
        continue;
    let count =0;
    for(let j=0; j<message.length; j++)
    {
        if(message[i]===message[j])
        {
            count++
        }
    }
    console.log(message[i] + "=" + count)
 
    counted = counted+message[i]
}