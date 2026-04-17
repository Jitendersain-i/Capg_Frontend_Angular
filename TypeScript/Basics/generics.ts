// function user<T>(a : T) :T{
//     return a;
// }

// let data=<string> user("Hello")
// let data2=<number> user(20)
// let data3=<boolean> user(true)
// let data4=<null> user(null)

// console.log(data);


// // Multiple generics types
// function Person<T, L>(name : T, age:L) {
//     return[name, age]

// }
// let p1 = Person<string, number>("Jeetu", 56)
// console.log(p1);

// //Create a function with generic type which is having a 3 parameter and all the parameter a re of type genric only and console all the parameter

// function Data<A, B, C>(name : A, age: B, Edu : C){
//     return [name, age, Edu]
// }
// let p2 = Data<string,number, string>("Teju", 34, "B.Tech")
// console.log(p2);

// generics with interface

// interface user<T>{
//     username : T,
//     age : number,
//     gender: string
// }
//  let user1 : user<string>={
//     username : "Teja",
//     age : 45,
//     gender : "Male"
//  }

//  let user2 : user<number> ={
//     username : 101,
//     age : 34,
//     gender: "Female"
//  }


 // Create a multiply type with the help of generics in interface and pass t type to the property some property must be optional sonme should be const we should not modify those property
//  interface Multiply<T> {
//     readonly id: number;  
//     name : string;
//     age: T;
//     result?: string;            
// }

// const data: Multiply<number> = {
//     id: 1,
//     name: "Aman",
//     age: 7
// };


//  // create a interface with generics then make another iinterface extend 1st one
//  interface Company<T> {
//     id: T;
//     name: string;
// }
// interface Employee<T> extends Company<T> {
//     salary: number;
// }
// const emp: Employee<number> = {
//     id: 101,
//     name: "Jitender",
//     salary: 50000
// };

// class Laptop<T>{
//     model : T;

//     constructor(model : T){
//         this.model = model;
//     }
// }

// let lapModel = new Laptop<string>("Teja");
// console.log(lapModel);

console.log("This is sample text for testing purpose");


// type assertion
let username:unknown = "Jeetu";
// console.log(username.toUpperCase());   // directly we can't use this
console.log((username as string).toUpperCase());   // developer insisting that it is a string type so take it as a string

// another example of assertion
let a:any = "hello";
console.log(a.length);
a = <boolean>true;
if(a) {
    console.log("this is boolean value");
}
else {
    console.log("this is not boolean value");
}


let head = document.getElementById("heading") as HTMLHeadElement;
head.style.background = "yellow";
