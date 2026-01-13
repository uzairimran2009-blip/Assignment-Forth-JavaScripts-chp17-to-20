// Questions 01
let multiarr = [
    [],
    [],
    [],
]

// Questions 02
let matrixarr = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
]
for (let i = 0; i < matrixarr.length; i++) {
    document.write(`<h3>${matrixarr[i]} <br>`)
}
document.write(`<br><br>`)

// Questions 03
for (let i = 1; i <= 10; i++) {
    document.write(`${i} <br>`)
}
document.write(`<br><br>`)

// Questions 04
let tableNum = Number(prompt(`Enter your Table Number`));
if (tableNum == "" || tableNum == null) {
    alert(`Invalid input. Please enter a number.`);
} else if (tableNum.toString() == `NaN`) {
    alert(`This is are wrong number`)
}

let tableLen = Number(prompt(`Enter your Table Lenght`));
if (tableLen == "" || tableLen == null) {
    document.write(`<br><h1>Table of ${tableNum} <br> Lenght 10<br></h1>`);
    for (let i = 1; i <= 10; i++) {
        document.write(`<b> ${tableNum} x ${i} = ${tableNum * i} <br>`)
    }
} else {
    document.write(`<h1>Table of ${tableNum} <br> Lenght ${tableLen}</h1>`)
    for (let i = 1; i <= tableLen; i++) {
        document.write(`<b> ${tableNum} x ${i} = ${tableNum * i} <br></b>`)
    }
}
if (tableNum.toString() == "NaN") {
    alert("This is are wrong number")
}
document.write(`<br><br>`)

// Questions 05
let fruitsarry = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruitsarry.length; i++) {
    document.write(`<b> ${fruitsarry[i]} <br>`);
}
document.write(`<br>`)
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    document.write(`Element at index ${i} is ${fruits[i]} <br>`);
}
document.write(`<br><br>`)

// Questions 06(a)
document.write(`Counting: <br><br>`)
for (let i = 1; i <= 15; i++) {
    document.write(`${i} , `)
}
// Questions 06(b)
document.write(`<br><br>`)
document.write(`Reverse counting: <br><br>`)
for (let i = 10; i >= 1; i--) {
    document.write(`${i} , `)
}
// Questions 06(c)
document.write(`<br><br>`)
document.write(`Even: <br><br>`)
for (let i = 0; i <= 20; i += 2) {
    document.write(`${i} , `)
}
// Questions 06(d)
document.write(`<br><br>`)
document.write(`Odd: <br><br>`)
for (let i = 1; i <= 20; i += 2) {
    document.write(`${i} , `)
}
// Questions 06(e)
document.write(`<br><br>`)
document.write(`Series: <br><br>`)
for (let i = 2; i <= 20; i += 2) {
    document.write(`${i}k, `)
}
document.write(`<br><br><br>`)

// Questions 07
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
let match = false;

for (let i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        match = true;
        document.write(`${userInput} is available at index ${i} in our bakery`);
        break;
    }
}

if (!match) {
    document.write(`We are sorry. ${userInput}  is<b> not available </b> in our bakery`);
}
document.write(`<br><br><br>`)

// Questions 08
let largestArr = [24, 53, 78, 91, 12];
let largest = largestArr[0];

for (let i = 0; i < largestArr.length; i++) {
    if (largestArr[i] > largest) {
        largest = largestArr[i];
    }
}
document.write(`Array items: ${largestArr} <br> The largest number is ${largest}`);
document.write(`<br><br><br>`)

// Questions 09
let smallestArr = [24, 53, 78, 91, 12];
let smallest = smallestArr[0];

for (let i = 0; i < smallestArr.length; i++) {
    if (smallestArr[i] < smallest) {
        smallest = smallestArr[i];
    }
}
document.write(`Array items: ${smallestArr} <br> The largest number is ${smallest}`);

// Questions 10
document.write(`<br><br>`)
for (let i = 5; i <= 100; i += 5) {
    document.write(`${i} , `)
}