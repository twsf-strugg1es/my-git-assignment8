// Question 1:

const fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log("After Push:", fruits);

fruits.pop();
console.log("After Pop:", fruits);



// Question 2:

const numbers = [10, 20, 30, 40, 50];

const multipliedNumbers = numbers.map(num => num * 2);
console.log("Map Result:", multipliedNumbers);

const filteredNumbers = numbers.filter(num => num > 25);
console.log("Filter Result:", filteredNumbers);



// Question 3: 

const student = {
    name: "Rahim",
    age: 22
};

console.log("Object Keys:", Object.keys(student));

console.log("Has age property:", student.hasOwnProperty("age"));



// Question 4: 


const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];

console.log("Merged Array:", mergedArray);



// Question 5:

function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log("Sum:", sum(10, 20, 30));


// Question 6:

console.log(a);

var a = 10;

/*
Output:
undefined

Reason:
Variable declarations using var are hoisted,
but their value assignment is not.
*/