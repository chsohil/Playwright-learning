let laptop = {

  brand  : "apple",
  price : 5000,

  display :function(){

    console.log("brand of the laptop is:", this.brand)
    console.log("price of the laptop is:", this.price)
  }

};

laptop.display()