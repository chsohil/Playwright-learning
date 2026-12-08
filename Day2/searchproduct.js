let products = ["macbook", "lenovo", "asus","hp","samsung","dell","aaanfksjadn"]
let found = false
for(let i=0;i<products.length;i++)
{
    if(products[i]==="macbook")
    { 
        found =true
        break;

    }
}
if(found)
{
    console.log("element is found");
}
else
{
    console.log("element is not found")
}