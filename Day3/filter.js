let prices = [500, 1200, 800, 2000, 3000];

 let costlyprices  = prices.filter(function(price){

      return(price>1000)

 })
 console.log(costlyprices)