
// Task1
function welcomeMessage(name) {
    let message = "Welcome, " + name + "!";
    console.log(message); 
    return message; 
}
 welcomeMessage("Jeetu");

// Task2 : Create an anonymous function na declare it in a variable  it should return table of 9 particular number number
let tableOf9 = function(number) {
    let table = [];
    for (let i = 1; i <= 10; i++) {
        table.push(number * i);
    }
    return table;
}
console.log(tableOf9(9));

// Task3 : Create a nested function Grand PArent --> Parent --> Child  --> grand child and pass values to each other

function GrandParent(grandParentMoney) {
    function Parent(parentMoney) {
        function Child(childMoney) {
            function GrandChild(grandChildMoney) {
                let totalMoney = grandParentMoney + parentMoney + childMoney + grandChildMoney;
                return totalMoney;
            }
            return GrandChild(10000);
        }   
        return Child(5000);
    }   
    return Parent(20000);
}
console.log(GrandParent(50000));

// Task4 : Create  one function high order function which accept one callback function and perform some operation

function higherOrderFunction(name, callback) {
    console.log("Hello " + name);
    callback(name);
}
function callback(name2) {
    console.log("Welcome to the world of JavaScript, " + name2 + "!");
}
higherOrderFunction("Jeetu", callback);
