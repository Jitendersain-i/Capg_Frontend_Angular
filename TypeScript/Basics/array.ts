// let arr = [1,3,4,"hi"]

// let arr1 : number[] =[1,45,56,48]
// let arr2 : (number | string) [] = [1,5,3,"Ho", "Jingle"]
// arr2.push("nestle")
// console.log(arr2);

// let arr3: readonly number[]=[1,2,3,4]
// // arr3.push(5)

// let arraydata : {name : string}[]= [
//     { name : "abc"},
//     { name : "xyz"},
//     {name : "pqr"}
// ]

//tuple will resyrict the length of an array
// let arr4:[string, number, boolean, string] =["abc", 40, true,"gym"] 
// arr4.push(78)
// console.log(arr4);


// type num = number;
// let age: num = 22
// console.log(age);

// type obj ={
//     name : string,
//     age ?: number,
//     city ? : string,
//     male ? : boolean
// }

// let user1: obj ={
//     name: "Jeetu"
// }
// let user: obj ={
//     name : "Teju"
// }

// type Data = string | number;

// let value: Data;
// value = "Hello"; 
// value = 100; 

// type newArr =number[]
// let arr: newArr=[5,6,7,8]

// type newArr1 = (number | string)[]
// let arr1: newArr1 =[4,5,"JI", "Tu"]

// function UserData(a : newArr){
//     return a;
// }
// console.log(UserData([1,3,4,5,]));
// console.log(UserData([3,5,6,4,3]));


// type fun =(a: string, b:string) => string;
// let UserFun: fun = (a,b) => {
//     return `${a}`
// }


// Primitive : Define a type alias Username that represents a simple String.

type Username = string;
let name1: Username = "Jeetu"
console.log(name1);

// Object : Create a alias Car with two properties: brand string and year number.

type Car = {
    brand : string,
    year : number
}
let carData :Car ={
    brand : "BMW",
    year : 2005
}
console.log(carData);
// Optional property: DEfine a profile type where bio is optional string and id is a number

// type Profile = {
//     bio ? : string,
//     id : number
// }
// let pdata : Profile ={
//     id : 101

// }
// console.log(pdata);
// // Function: Create a type alias MAthOp for a function that takes 2 numbers and return a number

// // Array : Define a type alias PriceList that represent an array of numbers.

// interface User {
//     readonly userName : string,
//     age : number,
//     skills : string[],
//     details?:() => {}

// }

// let user1 : User ={
//     userName : "Jeetu",
//     age : 20,
//     skills : ["html", "css", "js", "java"],
   
// }
// console.log(user1);

// // Splitting of the inerface
// interface clg{
//     fees : number
// }
// interface clg{
//     camp : string
// }
// interface clg{
//     stream : string
// }
// let lpu : clg ={
//     camp : "punjab",
//     stream : "B.Tech",
//     fees : 1000000000
// }
// console.log(lpu);


// interface Machine{
//     price :string;
//     waranty : number;
// }

// interface Projector extends Machine{
//     brand : string;
//     resolution :string;
// }

// let abc:Projector = {
//     price : "5555",
//     waranty:2,
//     brand : "lg",
//     resolution : "20 * 50"
// }

// console.log(abc);



// interface laptop {
//     price : number,
//     warranty : number,
//     display : string
// }
// interface lenovo extends laptop {
//     processor : string,
//     Ram : string
// }
// let device: lenovo ={
//     price : 300000,
//     warranty : 3,
//     display : "Amoled",
//     processor : "I5",
//     Ram : "32Gb"

// }
// console.log(device);

class Demo{
    username : string ="abc"
    age : number =60
}
let mydata = new Demo()
console.log(mydata);
console.log(mydata.age);

class IT {
    Sector: string;
    Money: number;

    constructor(Sector: string, Money: number) {
        this.Sector = Sector;
        this.Money = Money;
    }
}

class Capgemini extends IT {
    Services: string;

    constructor(Services: string, Sector: string, Money: number) {
        super(Sector, Money);
        this.Services = Services;
    }
}

let data1 = new Capgemini("Consulting", "IT Sector", 50);

console.log(data1);




