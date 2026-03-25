// ZAD 1
/*
for (let i = 0; i <= 10; i++) {
    if (i % 2 == 0) {
        console.log(i)
    }
}
sum = 0
for (let i = 0; i <= 10; i++) {
    console.log(i)
    sum += i
}
console.log(sum)
*/
// ZAD 2
/*
let count = 0;
while (count < 3) {
    console.log("Count:",count);
    count++;
}

num = 5
while (num) {
    num--;
    console.log(num)
}
*/

/*
let doValue = 0;
do {
    console.log("Value:", doValue);
    doValue++; 
} while (doValue < 3);

for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i)
}
*/

//ZAD4
/*
for (let i = 0; i <= 10; i++) {
    if (i === 5) {
        continue;
    }
    if(i == 8) {
        break;
    }
    console.log(i)
}
*/

/*
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`i = ${i}, j = ${j}`);
    }
}
*/

//ZAD5
/*
for (let i = 1; i <= 4; i++) {
    for (let j = 1; j == i; j++) {
        console.log("*")
    }
    console.log()
}
*/

/*
function sum(a, b) {
    return a + b;
}

console.log(sum(3, 5));

//zad1
function multiply(n1, n2) {
    return n1 * n2
}
console.log(multiply(2, 2));
*/

/*
function sayHello(name) {
    console.log(`Hello, ${name}`);
}
sayHello("Timofey");

//zad2
function printInfo(name, age){
    console.log(`Hello, меня зовут ${name}, мне ${age} лет!`)
}
printInfo("Ринат", 19)
*/

/*
function greet(name = "Гость") {
    console.log("Привет, " + name);
}
greet();
greet("Анастасия");

//zad3
function calculateDiscount(price, discount = 10) {
    console.log(`Цена: ${price} P и скидка: ${discount} %`)
    sum = price * discount / 100
    sum1 = price - sum
    console.log(sum1) 
}
calculateDiscount(price = 500)
calculateDiscount(price = 500, discount = 25)
*/
/*
const add = function (a, b) {
    return a + b;
}
console.log(add(2, 3));

function makeCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function sumFunc(a, b) {
    return a + b;
}
const sumFunc2 = (a, b) => a + b;
const double = x => x * 2;
const sumFunc3 = (a, b) => a + b;
const sayGreeting = () => console.log("Hello");
const square = x => x * x;
const calculate = (a, b) => {
    let result = a + b;
    return result * 2;
}
*/

/*
let numberArr = [1, 2, 3, 4, 5];
console.log(numberArr)

console.log(numberArr[0]);
console.log(numberArr[1]);

console.log(numberArr.length);

numberArr.push(10);
console.log(numberArr);

numberArr.pop()
console.log(numberArr);
*/

//Zad 1

/*
let colors = ["red", "blue", "green"];
console.log(colors[0]);
console.log(colors[2]);

 colors[1] = "yellow"
 console.log(colors);
*/

//Zad 2

/*
let students = [];
students[0] = "2"
students[1] = "9"
students[2] = "4"
console.log(students);

students.pop();
console.log(students);
*/

/*
let number2 = [10, 20, 30];
for (let i = 0; i < number2.length; i++) {
    console.log(number2[i]);
}

for(let value of number2) {
    console.log(value);
}

let mixedArray = [1, "text", true, 3.14];
console.log(mixedArray);

console.log(numbersArr.includes(1));
console.log(numbersArr.indexOf(2));

console.log(fruits.includes("яблоко")); // true
console.log(fruits.includes("манго")); // false
*/

/*
//zad4
let city = ["Камышин", "Волгоград", "Нижний Новгород", "Высокогорье"];

for (let gor of city) {
    console.log(gor)
    if (gor === "Камышин") {
        console.log(gor.indexOf("Камышин"))
    }
}
    */

/*
let user2 = {
    name: "Ivan",
    age: 20,
    isStudent: true,
    sayHello: function() {
        console.log(`Hello, my name is ${name}`);
    },
};

console.log(user2);

console.log(user2.name);
console.log(user2.age);

user2.sayHello();
*/

/*
//zad1
let book = {
    title: "ДамирСтан",
    author: "Дамир Рифатович Рахматулин",
    year: "12.12.1912"
}
console.log(book.title)
console.log(book.author)
console.log(book.year)

book.year = "12.12.1812"

console.log(book.year)
*/

/*
user2.age = 30;
user2.name = "Кирилл";
delete user2.isStudent;
console.log(user2);
*/

/* 
//zad2
let car = {
    brand: "Toyota",
    year: 2020,
    getInfo: function() {
        console.log(`Автомобиль: ${brand}, год производства: ${year}.`)
    },
};
*/

for (let key in user2) {
  console.log(key + ": " + user2[key]);
}

//zad3
let product = {
  name: "Молоко",
  age: "3 года"
};
for (let n1 in product) {
    console.log(n1 + ": " + product[n1]);
}

let student = {
    name: "Grig",
    skills: ["HTML", "CSS", "JS"],
    address: {
        city: "Volschzky",
        street: "Pushkina",
    },
};
console.log(student.skills[0]);
console.log(student.address.city);