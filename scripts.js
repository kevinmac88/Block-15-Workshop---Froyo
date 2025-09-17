//get users order in the form of comma seperated values
const userFlavors = prompt(
  "Please enter your order as a comma seperated list.",
  "vanilla, vanilla, strawberry, strawberry, strawberry,  chocolate, boysenberry"
);

const flavors = userFlavors.split(","); //goes until each comma followed by a space and adds item to array

//creater an empty order object
const orders = {};
//want an object where keys are the flavors
//v:2 s:3 c:1 b:1
//set order to empty object, loop flavors, if flavor is not in orders: put flavor in object, set value to 1, else increment by 1 , return order

//loop over array
for (let i = 0; i < flavors.length; i++) {
  //check if flavor is not alreayd in orders object
  //use in operator, treat flavor from the array as a key for the object. remember the objects format should be something like
  //{vanilla: 2, chocolate: 3}
  flavors[i] = flavors[i].trim();

  if (!(flavors[i] in orders)) {
    //add flavors to object and set value to 1
    orders[flavors[i]] = 1;
  }

  //else we increment the value of the property / flavor by 1
  else {
    orders[flavors[i]] += 1;
  }
}

console.log(orders);
