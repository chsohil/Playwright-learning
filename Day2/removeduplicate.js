let message = "programming"
let counted = ""
let result = ""
for(let i=0; i<message.length; i++)
{
  if(counted.includes(message[i]))
    continue;

    result = result+message[i]
    counted = counted+message[i]

}
console.log(result)