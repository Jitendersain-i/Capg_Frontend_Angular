// let Demo :{
//     name : string,
//     age : number,
//     city : string,
//     isMarried : boolean

// } = {
//     name : "abc",
//     age : 24,
//     city : "Xyz",
//     isMarried : true 
// }

// console.log(Demo)

// let Car :{
//     carname ?: string,
//     brand : string,
//     price ?: number,
//     availaible ? : boolean
// }

// Car ={
//     brand : "BMW"
// }
// console.log(Car);


// Special Datatype
//1.  any is not secure it go for the method mismatch

// let a: any
// a = "abc"
// a = 20
// a = true 
// a ={}

// console.log(a.toUpperCase());

//2.  Unknown  safer version of any. It will allow any type of datatype but go through typechecking.

// let a: unknown
// a = "abc"
// a = 20
// a = true 
// a ="abcd";
//  if(typeof a == "string"){
//     console.log(a.toUpperCase());
//  }
//  else {
//     console.log("Not a Valid state");
//  }

// function which is having 3 parameters and console those parameters and make sure function should not return anything
// 3. Void make sure that our function return nothing only undefined
// function func(a: number, b: string, c: number) : void{
//     return undefined;
// }
// func(10, "Aloo", 20);


//4. Never return nothing mainly used in the loop which is runnning endlessly,  it does not return the undefined also like void 
// function User(a : String): never{
//     throw new Error("404 data not found so we cant reach the endpoint")
// }
// User("hi")


// Create a function that does not return anything apart from undefined
function showMessage(): void {
    console.log("This function returns nothing");
}
showMessage();
// Create a function that ever never excecutes
function infiniteLoop(): never {
    while (true) {}
}
//Create object with 4 proprtties and 1 property has nested object
let data : {
    name: string;
    age: number;
    isStudent ?: boolean;
    address: {
        city: string;
        pincode: number;
    };
} = {
    name: "Jitender",
    age: 22,
    isStudent: true,
    address: {
        city: "Chandigarh",
        pincode: 45166
    }
};