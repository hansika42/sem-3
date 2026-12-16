/*console.log("hello");
let name = "hansika";
console.log (name);
if (true){
    console.log("hello");
}
for (let i = 1; i<=5; i++){
    console.log("i hate commitments");
}
let i = 10;
do{
    console.log(i);
    i++;
}
while (i<10);
let family = ["hansika","surya","vipin","neelam"];

for (let members of family){
    console.log(members);
}
let numbers=[10, 20, 30, 40];

for (let i=0; i<numbers.length; i++){
    console.log(numbers[i]);
}
function sum (a,b){
    console.log(a+b);
}
sum (4,5);
sum (2,3);
function sum (a,b){
    console.log(a*b);
}
sum (2,4);
windows.alert("alert");

// arrays 
let arr = [10,20,30,40,50];
console.log (arr[3]);
console.log (typeof arr);
arr.push(60);
arr.push(70);
arr.pop();
arr.unshift(0);
let x= arr.slice(1,4);
console.log (x);
let arr1 = [1,2,3];

let arr2 = arr1;

arr2.push(4);

console.log(arr1);
console.log(arr2);

//map and foreach
let nums = [1,2,3];

let a = nums.forEach((n) => n + 10);//arrow function is used 

let b = nums.map((n) => n + 10);

console.log(a);
console.log(b);
//learning objects 
let mobile = {
    call: "phone",
    camera: "snapchat",
    chating: "whatsapp",
    system: ["settings", "gallery", "google"]
}
mobile.camera= "no";
console.log(mobile.camera);
console.log(mobile["system"]);
console.log(mobile.system[1]);
delete mobile.chating;
// for (let key in mobile){
//     console.log (key,mobile[key]);
// }
console.log(Object.keys(mobile));
console.log(Object.values(mobile));

JAVASCRIPT
│
├── 1. BASICS                         ✅ DONE
│   ├── What is JavaScript?
│   ├── Variables: let, const, var
│   ├── Data Types
│   ├── Operators
│   ├── == vs ===
│   ├── != vs !==
│   ├── Conditional statements
│   │   ├── if
│   │   ├── else
│   │   └── else if
│   └── Basic execution flow
│
├── 2. LOOPS                          ✅ DONE
│   ├── for
│   ├── while
│   ├── do...while
│   ├── for...of
│   └── for...in
│
├── 3. FUNCTIONS                      ✅ MOSTLY DONE
│   ├── Function declaration
│   ├── Parameters & arguments
│   ├── return
│   ├── Function expression
│   ├── Anonymous functions
│   ├── Arrow functions
│   └── Callbacks
│
├── 4. ARRAYS                         ✅ DONE / STRONG
│   ├── Creating arrays
│   ├── Indexing
│   ├── References & copying
│   ├── splice()
│   ├── slice()
│   ├── forEach()
│   ├── map()
│   ├── filter()
│   ├── find()
│   ├── reduce()
│   ├── some()
│   ├── every()
│   └── sort()
│
├── 5. OBJECTS                       done 
│   ├── Object creation
│   ├── Properties
│   ├── Accessing properties
│   ├── Adding/updating/deleting
│   ├── Nested objects
│   ├── Object methods
│   ├── this
│   ├── Object.keys()
│   ├── Object.values()
│   ├── Object.entries()
│   └── Destructuring
│
├── 6. MODERN JAVASCRIPT (ES6+)       ⏳
│   ├── let / const
│   ├── Template literals
│   ├── Spread operator 
│   ├── Rest operator
│   ├── Destructuring
│   ├── Default parameters
│   ├── Optional chaining               doing
│   ├── Nullish coalescing
│   └── Modules
│
├── 7. SCOPE & JAVASCRIPT BEHAVIOR    ⏳ IMPORTANT
│   ├── Global scope
│   ├── Function scope
│   ├── Block scope
│   ├── Lexical scope
│   ├── Hoisting
│   ├── Temporal Dead Zone
│   ├── Closures
│   └── Execution context
│
├── 8. DOM                             ⏳
│   ├── What is DOM?
│   ├── Selecting elements
│   ├── Changing HTML
│   ├── Changing CSS
│   ├── Creating elements
│   ├── Removing elements
│   └── Events
│       ├── click
│       ├── input
│       ├── submit
│       └── event object
│
├── 9. ASYNCHRONOUS JAVASCRIPT         ⏳
│   ├── Synchronous vs asynchronous
│   ├── setTimeout()
│   ├── Callbacks
│   ├── Promises
│   ├── .then()
│   ├── .catch()
│   ├── async
│   ├── await
│   └── Event loop
│
├── 10. APIs & DATA                    ⏳
│   ├── JSON
│   ├── fetch()
│   ├── GET requests
│   ├── POST requests
│   ├── API responses
│   └── Error handling
│
├── 11. ERROR HANDLING                 ⏳
│   ├── try
│   ├── catch
│   ├── finally
│   └── throw
│
├── 12. BROWSER STORAGE                ⏳
│   ├── localStorage
│   ├── sessionStorage
│   └── JSON.stringify()
│       JSON.parse()
│
├── 13. ADVANCED JAVASCRIPT            ⏳
│   ├── Closures
│   ├── Higher-order functions
│   ├── Call stack
│   ├── Event loop
│   ├── Prototypes
│   ├── Classes
│   ├── Inheritance
│   └── Advanced this
│
└── 14. REAL PROJECTS                  ⏳
    ├── To-do app
    ├── Calculator
    ├── Quiz app
    ├── Weather/API project
    ├── CRUD application
    └── React.js*/

// let person = {
//     name: "Motu" ,
//     class: 3,
//     age: 5
// }
// console.log(age:6, ...person);
// rest 

let student = {
    name: "tanuj",
    age: 21,
    class: 14
};

let {name, ...details} = student;
console.log(name);
console.log(details);