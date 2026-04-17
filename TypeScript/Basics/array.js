"use strict";
// let arr = [1,3,4,"hi"]
let name1 = "Jeetu";
console.log(name1);
let carData = {
    brand: "BMW",
    year: 2005
};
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
class Demo {
    username = "abc";
    age = 60;
}
let mydata = new Demo();
console.log(mydata);
console.log(mydata.age);
class IT {
    Sector;
    Money;
    constructor(Sector, Money) {
        this.Sector = Sector;
        this.Money = Money;
    }
}
class Capgemini extends IT {
    Services;
    constructor(Services, Sector, Money) {
        super(Sector, Money);
        this.Services = Services;
    }
}
let data1 = new Capgemini("Consulting", "IT Sector", 50);
console.log(data1);
