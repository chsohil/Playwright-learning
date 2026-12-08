let name ="madam"
let reverse = ""
for(let i=name.length-1; i>=0; i--)

{
    reverse = reverse+name[i]
   
}
if(reverse==name)
{
    console.log("string is pallindrome")
}
else{
    console.log("string is not pallindrome")
}