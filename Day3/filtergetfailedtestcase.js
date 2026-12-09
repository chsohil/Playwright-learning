let testResults = [
    { testName: "Login Test", status: "Passed", duration: 5 },
    { testName: "Cart Test", status: "Failed", duration: 8 },
    { testName: "Checkout Test", status: "Passed", duration: 10 },
    { testName: "Payment Test", status: "Failed", duration: 7 },
    { testName: "Search Test", status: "Passed", duration: 4 }
];

let failed =  testResults.filter(function(testcase){
      
     return testcase.status==="Failed"

}).map(function(testcase){
   return testcase.testName
})

console.log(failed)