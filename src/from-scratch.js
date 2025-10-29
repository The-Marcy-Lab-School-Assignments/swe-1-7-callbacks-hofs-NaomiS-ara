// Create callback functions for Higher-Order Functions:
const logEachValue = (array) => { };
// now add a basic loop
array.forEach((value, index) => {
  //next use console.log with a template literal (backticks) to format and print the output
console.log(`Value: ${value}, index: ${index}.`);
});

// test example
logEachValue(["a", "b", "c"]);



// step 1 function definition
const makePeopleHappy = (peopleArray) => { }; // This is a good problem because it highlights the difference between using forEach for side effects/mutation and map for transformation/creating a new array.
// step 2 using forEach to iterate
peopleArray.forEach((person) => { // Just like in question 1, we use forEach to loop through the peopleArray. Since we are dealing with objects, we will name the callback argument person.
// step 3 mutating the object property
person.isHappy = true; // person.isHappy accesses the isHappy property of the current subject. = true; We assign the boolean value true to that property. This is the act of mutation that fulfills the requirement.
// successfully used forEach to perform a side effect (mutation) on each object in the array. HOORAY.



// step 1 function definition
const getEvenNumbers = (numbers) => { }; // this a great problem for introducing the .filter() method, which specifically designed to select a subset of elements that meet a condition.
// step 2 using the .filter() method. The filter method runs a callback function for every element in the array. It expects that callback function to return to either true or false.
// if callback returns true, the element is kept and included in the new array. If the callback returns false, the element is discarded
return numbers.filter((number) => {
  // step 3 defining the "Even" condition. To determine if a number is even, we use the modulo operator (%) The modulo operator returns the remainder of a division.
// line that goes inside the callback
return number % 2 === 0; // number % 2 calculates the remainder when number is divided by 2. === 0 compares the remainder to 0. The triple (===) checks for both value and type equity. return Because this line returns true or false, the filter method uses this result to decide whether to include the number in the new array.
}


  const doubleEveryNumber = (array) { };
return numbers.map((number) => {
  return number * 2 === 1;
}



const convertToBooleans = (values) => { };
return values.map(function(value) {
  return Boolean(value);
 });
}


// Create your own Higher Order Functions:
const myForEach = (array, callback) => { };
for (let i = 0; i < array.length; i++) {
  callback(array[i]); 
  }
}



const myMap = (array, transform) => { };
const result = [];

for (let i = 0 i < array.length; i++) {
  const newValue = transform(array[i]);
  result.push(newValue);
}
return result; 



const myFilter = (array, test) => { };
const result = [ ];

for(let i = 0; i < array.length; i++) {
  const value = array[i];
  if (test(value)) {
    result.push(value);
  }
}
return result;


const myFind = (array, test) => { };
  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    if (test(value)) {
      return value;
    }
  }
  return undefined;
}

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber: (numbers) => { },
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
