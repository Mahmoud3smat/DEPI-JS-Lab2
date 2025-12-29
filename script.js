//? 1- Create a function called ‘capitalizeWords’ that takes a string and returns the string with the first letter of each word capitalized.
function capitalizeWords(str) {
  if (!str) return "";

  return str
    .split(" ")
    .map((word) => word.at(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//! Test previous function
console.log("-------------- 1 --------------");
console.log(capitalizeWords("mahmoud esmat")); // Mahmoud Esmat
console.log(capitalizeWords("hello world")); // Hello World

//? 2- Create a function called ‘mergeSortedArrays’ that takes two sorted arrays and returns a single sorted array by merging them. ([1, 3, 5], [2, 4, 6]) ==> [1, 2, 3, 4, 5, 6]
function mergeSortedArrays(arr1, arr2) {
  const merged = [...arr1, ...arr2];

  return merged.sort((a, b) => a - b);
}

//! Test previous function
console.log("-------------- 2 --------------");
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]
console.log(mergeSortedArrays([-3, -3, 9, 2], [-8, 4, -6])); // [-8, -6, -3, -3, 2, 4, 9]

//? 3- Write a function called ‘sumOfSquares’ that takes an array of numbers and returns the sum of their squares.
//* Hint : use reduce method
function sumOfSquares(arr) {
  return arr
    .map((item) => item ** 2)
    .reduce((prev, current) => prev + current, 0);
}

//! Test previous function
console.log("-------------- 3 --------------");
console.log(sumOfSquares([3, 0, 5, 8, 3, 4])); // 3 + 0 + 5 + 8 + 3 + 4 ==>  23
console.log(sumOfSquares([-3, 5, -5, 8, 5])); // -3 + 5 + -5 + 8 + 5 ==>  10

//? 4- Create a function called ‘filterArray’ that takes an array and a callback function. The filterArray function should return a new array
//? that contains only the elements for which the callback function returns true.
//* Hint : do not use built in methods
// let result = arr.filter((el) => el % 2 === 0)
function filterArray(arr, fun) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (fun(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

const evenNumbers = (ele) => ele % 2 === 0;
const oddNumbers = (ele) => ele % 2 !== 0;

//! Test previous function
console.log("-------------- 4 --------------");
console.log(filterArray([1, 2, 3, 4], evenNumbers)); // [2, 4]
console.log(filterArray([1, 2, 3, 4], oddNumbers)); // [1, 3]

//? 5- Create a function called ‘mapArray’ that takes an array and a callback function. The mapArray function should return a new array
//? where each element is the result of the callback function applied to the corresponding element of the input array.
//* Hint : do not use built in methods
// let result = arr.map((el) => el * 2)
function mapArray(arr, fun) {
  let newArr = [];

  for (let i = 0; i < arr.length; i++) {
    newArr.push(fun(arr[i]));
  }

  return newArr;
}

const doubleNum = (el) => el * 2;
const squareNum = (el) => el ** 2;

//! Test previous function
console.log("-------------- 5 --------------");
console.log(mapArray([1, 2, 3, 4], doubleNum)); // [2, 4, 6, 8]
console.log(mapArray([1, 2, 3, 4], squareNum)); // [1, 4, 9, 16]

//? 6- Create a function called ‘reduceArray’ that takes an array, a callback function, and an initial value. The reduceArray function should return
//? a single value that is the result of applying the callback function to each element of the array, using the initial value as the starting point.
//* Hint : do not use built in methods
// let result = arr.reduce((prev, current) => prev + current, 0)
function reduceArray(arr, fun, initialValue) {
  let result = initialValue;

  for (let i = 0; i < arr.length; i++) {
    result = fun(result, arr[i]);
  }

  return result;
}

const sumNum = (prev, current) => prev + current;
const mulNum = (prev, current) => prev * current;

//! Test previous function
console.log("-------------- 6 --------------");
console.log(reduceArray([1, 2, 3, 4], sumNum, 0)); // 0 + 1 + 2 + 3 + 4 => 10
console.log(reduceArray([1, 2, 3, 4], mulNum, 1)); // 1 * 1 * 2 * 3 * 4 => 24

//? 7- Create a function called 'forEachArray' that takes an array and a callback function. The forEachArray function should apply the callback function to each element of the array.
//* Hint : do not use built in methods
// arr.forEach((el) => console.log(el))
function forEachArray(arr, fun) {
  for (let i = 0; i < arr.length; i++) {
    fun(arr[i], i, arr);
  }
}

//! Test previous function
console.log("-------------- 7 --------------");
forEachArray([1, 2, 3, 4], (el) => console.log(el)); // 1, 2, 3, 4
forEachArray([1, 2, 3], (el, i) => console.log(el + i)); // (1 + 0), (2 + 1), (3 + 2) => 1, 3, 5

//? 8- Write a function called 'findMax' that takes an array of numbers and returns the maximum number in the array.
//* Hint : use Math.max()
function findMax(arr) {
  // let max = arr[0];

  // for (let i = 1; i < arr.length; i++) {
  //   if (arr[i] > max) {
  //     max = arr[i];
  //   }
  // }

  // return max;

  // return arr.reduce((max, current) => {
  //   return current > max ? current : max;
  // });

  return Math.max(...arr);
}

//! Test previous function
console.log("-------------- 8 --------------");
console.log(findMax([1, 5, 3, 9, 2])); // 9
console.log(findMax([-10, -3, -20, -1])); // -1

//? 9- Write a function called 'mergeObjects' that takes two objects and returns a new object that combines the properties of both. If a
//? property exists in both objects, the value from the second object should be used.
const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });

//! Test previous function
console.log("-------------- 9 --------------");
const obj1 = { firstName: "OKK", secondName: "Esmat" };
const obj2 = { firstName: "Mahmoud", age: 23 };
console.log(mergeObjects(obj1, obj2)); // {firstName: 'Mahmoud', secondName: 'Esmat', age: 23}

//? 10- Write a function called 'invertObject' that takes an object and returns a new object where the keys and values are swapped. { a: 1, b: 2, c: 3 } ==> { 1: 'a', 2: 'b', 3: 'c' }
function invertObject(obj) {
  const inverted = {};

  for (const [key, value] of Object.entries(obj)) {
    inverted[value] = key;
  }

  return inverted;
}

//! Test previous function
console.log("-------------- 10 --------------");
console.log(invertObject({ a: 1, b: 2, c: 3 })); // { 1: 'a', 2: 'b', 3: 'c' }

//? 11- Write a function called 'omitKeys' that takes an object and an array of keys, and returns a new object that omits the specified keys. { a: 1, b: 2, c: 3, d: 4 } ==> omit (b , d) ====> { a: 1, c: 3 }
function omitKeys(obj, arr) {
  const newObj = {};

  for (const key in obj) {
    if (!arr.includes(key)) {
      newObj[key] = obj[key];
    }
  }

  return newObj;
}

//! Test previous function
console.log("-------------- 11 --------------");
console.log(omitKeys({ a: 1, b: 2, c: 3, d: 4 }, ["b", "d"])); // { a: 1, c: 3 }
console.log(omitKeys({ a: 1, b: 2, c: 3, d: 4 }, ["r", "d"])); // { a: 1, b: 2, c: 3 }

//? 12- Write a function called 'pickKeys' that takes an object and an array of keys, and returns a new object that includes only the specified keys. { a: 1, b: 2, c: 3, d: 4 } ==> omit (b , d) ====> { b: 2, d: 4 }
function pickKeys(obj, arr) {
  const newObj = {};

  for (const key in obj) {
    if (arr.includes(key)) {
      newObj[key] = obj[key];
    }
  }

  return newObj;
}

//! Test previous function
console.log("-------------- 12 --------------");
console.log(pickKeys({ a: 1, b: 2, c: 3, d: 4 }, ["b", "d"])); // { b: 2, d: 4 }
console.log(pickKeys({ a: 1, b: 2, c: 3, d: 4 }, ["r", "d"])); // { d: 4 }

//? 13- Write a function called 'reverseArray' that takes an array and returns a new array with the elements in reverse order.
function reverseArray(arr) {
  return arr.reverse();
}

//! Test previous function
console.log("-------------- 13 --------------");
console.log(reverseArray([1, 2, 3, 4])); // [4, 3, 2, 1]
console.log(reverseArray([5, 6, 7, 8])); // [8, 7, 6, 5]

//? 14- Write a function called 'countOccurrences' that takes an array and a value, and returns the number of times the value appears in the array.
function countOccurrences(arr, value) {
  let counter = 0;

  arr.forEach((el) => {
    if (el === value) {
      counter++;
    }
  });

  return counter;
}

//! Test previous function
console.log("-------------- 14 --------------");
console.log(countOccurrences([1, 2, 1, 3, 1, 4], 1)); // 3
console.log(countOccurrences([2, 2, 1, 2, 2, 1], 2)); // 4
