//Ques1 Create a Function type that accepts two numbers and return a number.
type MathOp = (a: number, b: number) => number;
let  multiply: MathOp = (a, b) => a * b;
console.log("Multiply Output:", multiply(5, 4));

// Create a varaible multiply using a type and implement it using ann arrow function
type PrintMessage = (message: string) => void;
const printMessage: PrintMessage = (message) => {
    console.log("Message:", message);
}
printMessage("Welcome To Japan");


//Create a function type that accepts a string and a return a void. Store it in a varaible called printMessage

//Create a function  add  with two variable overload signatures , Accepts 2 numbers 2 strings
//Create an overload function print: Accepts string Accepts number. It should print the value  in console
// Create an overloaded 