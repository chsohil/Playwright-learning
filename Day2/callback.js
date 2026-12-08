function addition(number1,number2)
{
     console.log(number1+number2)
}

function calculatetotal(callback)
{
    callback(10,20)
}
calculatetotal(addition)