// let age = 18;

// if (age>= 18) {
//   console.log("CAN VOTE");
// } else if (age < 18) {
//   console.log("Cannot Vote");
// } else if (age > 100) {
//   console.log("Does not exist");
// } else {
//   console.log("Invalid age");
// }


// let mark= 33;

// switch (true) {
//   case mark<35:{
//     console.log("Fail");
//     break;
//   }
//   case mark>=35:{
//     console.log("Pass");
//     break;
//     }
//   case mark>=70:{
//     console.log("Distinction");
//     break;
//   }
//   case mark>=80:{
//     console.log("First Class");
//     break;
//   }
//   case mark>=90:{
//     console.log("Topper");
//     break;
//   } 
//     default:{
//     console.log("Invalid mark");
//     break;
//   }
// }

// function Demo(a,b,c){
//     console.log(a,b,c);
// }

// Demo(1,2,5,9,2,1,3,4,5,6,7,8,9);


// function Demo(a,b,c, ...d){
//      return (a,b,c,d);
// }   

// console.log(Demo(1,2,5,4,5,7,8,9));

// let fun = function (){  
//     console.log("Hello");
// }
// fun();

 // Anonymous function .if stored in a variable then it is called as function expression



 //Nested function : function inside a function is called nested function

//  function Parent(parentmoney){
        
//         function Child(chilmoney){
//             console.log("Child function");
//             let total = chilmoney + parentmoney;
//             return total;
//         }
//         return Child(40000);
//     }

// console.log(Parent(60000));
debugger;
// function Bank(interest){
//     function RBI(rb_interest){
//         let total = interest + rb_interest;
//         function SBI(sbi_interest){
//             let total1 = total + sbi_interest;
//             return total1;
//         }   
//         return SBI(0.5);
//     }
//     return RBI(0.3);
// }
// console.log(Bank(0.7));

function higherOrderFunction(name,callback){
    console.log("Hello "+name);
    callback(name);
}

function callback(name2){
    return name2;
}

higherOrderFunction("John",callback);