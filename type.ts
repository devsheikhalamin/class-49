/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */


let a: string = "this is book";
let b: number = 123;
let c: null = null;
let d: undefined = undefined;

let s: number[] = [2, 4, 6, 87, 9];

type Test = string;

let t: Test = "sheikh";
// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

enum Role {
    ADMIN = "dhaka",
    ABCD = "Alo",
}

// type Test2 = {
//     name: string | number;
//     email: string | null;
//     address: "dhaka" | Role;
//     role: string;
//     test3: "aso" | "janina"
// }
//  ata hole ota na 

interface Test2 {
    name: string | number;
    email: string | null;
    address: "dhaka" | Role;
    role: string;
    test3: "aso" | "janina"
}




let Abcd = {
    name: "sheikh",
    email: "sheikh@email.com",
    address: "dhaka",
    role: Role.ABCD,
}

let Alo: Test2 = {
    name: "sheikh",
    email: "sheikh@email.com",
    address: Role.ADMIN,
    role: "abcd",
    test3: "aso"
    
}

// type Um = string[];

// type Um = Array<string>;

// type Um<T> = Array<T>;


// let ww: Um<string> = ["allah akbar"];

// let oo: Um<number> = [2, 45, 6];

// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

type we<T> = Array<T>;

type TestO = {
    name: string;
    color: string;
    bent?: string;
}

let my1:we<TestO> = [{
    name:'hi',
    color:'hmmm',
    bent: 'hello',
}];