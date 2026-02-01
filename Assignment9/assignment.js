// 1. VARIABLE SCOPE DEMONSTRATION

function scopeDemo() {
    if (true) {
        var functionScoped = "I am var";
        let blockScoped = "I am let";
        const alsoBlockScoped = "I am const";
    }
    console.log(functionScoped); // Works
    // console.log(blockScoped); // Would throw ReferenceError
}


//   2. ARRAY ACCESSING
const fruits = ["Apple", "Banana", "Mango", "Blueberry", "Peach"];

function getSecondFruit() {
    return fruits[1]; // Returns "Banana"
}


//  3. PUSH AND POP
function modifyArray(arr) {
    arr.push("Kiwi"); // Adds to end
    arr.pop();        // Removes from end
    return arr;
}


//  4. ARRAY MAP (SQUARING NUMBERS)
const nums = [1, 2, 3, 4, 5];

function squareNumbers(arr) {
    return arr.map(num => num * num);
}


//   5. ARRAY FILTER (ODD NUMBERS)

function filterOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}


//   6. OBJECTS AND GREETINGS

const person = {
    name: "Jordan",
    age: 25,
    occupation: "Software Engineer"
};

function logGreeting(p) {
    console.log(`Hello! My name is ${p.name}, I am ${p.age} years old and I work as a ${p.occupation}.`);
}


//   7. RECTANGLE AREA (OBJECT DESTRUCTURING)

function calculateArea(rect) {
    return rect.width * rect.height;
}


//   8. OBJECT KEYS

function getKeys(obj) {
    return Object.keys(obj);
}


//   9. MERGING OBJECTS

function combineObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}


//   10. ARRAY REDUCE (SUMMATION)

function calculateSum(arr) {
    return arr.reduce((accumulator, current) => accumulator + current, 0);
}

// Testing the functions
console.log("Second Fruit:", getSecondFruit());
console.log("Squared Numbers:", squareNumbers(nums));
console.log("Odd Numbers:", filterOddNumbers(nums));
console.log("Sum of Numbers:", calculateSum(nums));
logGreeting(person);