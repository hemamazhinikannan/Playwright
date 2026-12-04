let names: string[] = [];  // Declaration of an empty string array 
// Initializing values into the array names[0] = "john";  names[1] = "smith"; names[2] = "peter"; names[3] = "scott"; 
// Alternative way to initialize an array 
let names2: string[] = ["john", "smith", "peter", "scott"]; 


// let empNames: Array<string> = ["john", "smith", "peter", "scott"]; // Array of strings 
// let empIds: Array<number> = [101, 102, 103, 104]; // Array of numbers 
// let data: Array<string | number> = ["john", "smith", 101, 102]; // Union type (string or number) 
// let data2: Array<any> = [1, "john", true, null]; // Array allowing multiple data types 


 
// console.log(names2);    // Output: ['john', 'smith', 'peter', 'scott'] 
// console.log(names2[1]); // Output: smith 
// console.log(names2[4]); // Output: undefined (index out of bounds) 


// for (let i = 0; i < empNames.length; i++) 
// {
//     console.log(empNames[i]); 
// }


// for (let i in empIds) {     console.log(empIds[i]); // 'i' represents index 
// } 

// for (let i in empIds) {     console.log(i); // 'i' represents index 
// } 

// for (let element of data) {     console.log(element); // 'element' represents actual array values 
// } 


// function search(ele: number, arr: number[]): boolean { 
//     for (let i = 0; i < arr.length; i++) {         if (arr[i] === ele) { 
//             return true; // Element found 
//         } 
//     } 
//     return false; // Element not found 
// } 
 
// let arr: number[] = [10, 20, 30, 40, 50]; 
// console.log(search(20, arr));  // Output: true console.log(search(100, arr)); // Output: false 
 


// function capitalizeWords(arr: string[]): string[] { 
//     let result: string[] = [];   for (let i in arr) {         
//         result[i] = arr[i].toUpperCase(); 
        
//     } 
//     return result; 
// } 

 
// let words: string[] = ["hello", "world", "typescript"]; 

// console.log(capitalizeWords(words)); // Output: ["HELLO", "WORLD", "TYPESCRIPT"]


// let fruits = ['kiwi', 'apple', 'banana', 'mango']; 
// let selected = fruits.slice(1, 3); 
// console.log(selected); 
// console.log(fruits);

// let fruits1= ['apple', 'banana', 'cherry'];
//  fruits1.splice(1, 2); 
//  console.log(fruits1); 
// // Output: ['apple', 'cherry'] 
// //Example 2 – Add: 
// fruits1.splice(1, 0, 'orange'); console.log(fruits1); 
// // Output: ['apple', 'orange', 'cherry'] 

let fruits = ['apple', 'banana'];
fruits.forEach((fruit, i) => 
{  
     console.log(`${i + 1}. ${fruit}`); 
}); 



// let nums = [1, 2, 3];

// let squares = nums.map((n) => {
//     return n * n;
// });
// console.log(squares);



// let nums = [1, 2, 3, 4]; 
// let evens = nums.filter((n) =>
// { return n % 2 === 0
// })
// console.log(evens); 

let nums = [1, 2, 3];

let total = nums.reduce((sum, n) => sum / n);

console.log(total);