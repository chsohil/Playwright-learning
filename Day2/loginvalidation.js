

function login(username, password)
{
 if(username === "admin" && password === "admin123")
 {
   return("login sucessfull")

 }
 else{
    return("login failed")
 }


}
let result = login("admin", "admin123")
console.log(result)