class employee{

 work()
 {
    console.log("employee name is sohil")
 }
 
}
class company extends employee

{
    work()
    {
        console.log("works a apple")
    }

}
const obj1 = new company()
obj1.work()