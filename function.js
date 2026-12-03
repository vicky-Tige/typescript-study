"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
let sum1 = add(12, 23.4);
console.log(sum1);
// param type annota
function add_values(a, b) {
    return a + b;
}
//funcs that dont return a value : void 
function greeting(name) {
    console.log("Hello ", name);
}
greeting("Jack");
function hello(name) {
    console.log(`Hello ${name}`);
}
hello("Anne");
hello();
function calculateDiscount(price, discount = 10) {
    let discount_amount = (price * discount) / 100;
    let overall_price = price - discount_amount;
    return overall_price;
}
console.log(calculateDiscount(1000));
function createProfile(name, age) {
    if (age === undefined) {
        return `${name}'s age is unkown `;
    }
    return `${name} is ${age} years old `;
}
console.log(createProfile("Alicia", 20));
function getGrade(marks) {
    if (marks >= 70 && marks <= 100) {
        return "A";
    }
    else if (marks >= 60 && marks <= 69) {
        return "B";
    }
    else if (marks >= 50 && marks <= 59) {
        return "C";
    }
    else if (marks >= 40 && marks <= 49) {
        return "D";
    }
    else
        return "E";
}
console.log(getGrade(80));
//# sourceMappingURL=function.js.map