//You are given an array of numbers. Your task is to use iteration methods to filter and transform this array.

const numbers = [10, 13, 20, 25, 38, 35, 40];
const above25 = numbers.filter((number) => {
       return number >= 25;  
});

console.log(above25);


// const newArray = someArray.filter((arrayElement) => {
    // return CONDITION;
//   });
const divi = numbers.filter((number) => {
    return number % 5 === 0;
});

console.log(divi);

const squared = numbers.map((number) => {
    return number * number;
});


console.log(squared);


const multi = numbers.map((number) => {
    return number * 2;
});


console.log(multi);


const above20 = numbers.filter((number) => {
    return number >= 20;  
});
console.log(above25);

const squaredNe = above25.map((number) => {
    return number * number;
});


console.log(squaredNe);

const last = divi.map((number) => {
    return number * 3;
});


console.log(last);