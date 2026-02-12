// Declaring and Invoking Functions

function greet(name = ' Lucius') {
    return  "Hello" + name;
}

console.log(greet(' Maximus'));
console.log(greet());

// Working with Parameters and Returning Values

function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log(addNumbers(9,10));

// Function Scope

let y = 15;

function changeValue(){
    let y = 13;
    console.log("The value of y inside the function is:", y);
}

console.log("The value of y outside the function is:", y);

changeValue();

// Closures

function outerFunction() {
    let count = 0;
    return function() {
       count++;
       console.log("Count is increase to", count);
    }

}

let counter = outerFunction();

counter();
counter();
counter();
