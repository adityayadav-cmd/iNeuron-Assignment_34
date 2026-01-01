// 1. Declare firstName, lastName, country, city, age, isMarried, year variable and assign value to it and use the typeof operator to check different data types.
let firstName = "Aditya";
let lastName = "Yadav";
let country = "India";
let city = "Delhi";
let age = 22;
let isMarried = false;
let year = 2025;

console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof country);
console.log(typeof city);
console.log(typeof age);
console.log(typeof isMarried);
console.log(typeof year);

// 2. Boolean value is either true or false.
// a. Write three JavaScript statements which provide truthy value.
console.log(true);
console.log(1);
console.log("Hello");

// b. Write three JavaScript statements which provide falsy value.
console.log(false);
console.log(0);
console.log("");


// 3. Figure out the result of the following expressions first without using console.log(). 
// After you decide the result confirm it by using console.log()
// a. 4 > 3 && 10 < 12
// b. 4 > 3 && 10 > 12
// c. 4 > 3 || 10 < 12
// d. 4 > 3 || 10 > 12
// e. !(4 > 3)
// f. !(4 < 3)
// g. !(false)
// h. !(4 > 3 && 10 < 12)
// i. !(4 > 3 && 10 > 12)
// j. !(4 === '4')
console.log(4 > 3 && 10 < 12);        // true
console.log(4 > 3 && 10 > 12);        // false
console.log(4 > 3 || 10 < 12);        // true
console.log(4 > 3 || 10 > 12);        // true
console.log(!(4 > 3));                // false
console.log(!(4 < 3));                // true
console.log(!(false));                // true
console.log(!(4 > 3 && 10 < 12));     // false
console.log(!(4 > 3 && 10 > 12));     // true
console.log(!(4 === '4'));            // true

// 4. Even numbers are divisible by 2 and the remainder is zero. How do you check, if a 
// number is even or not using JavaScript?
let num = 10;

if (num % 2 === 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}

// 5. Write a code which can give grades to students according to theirs scores:
// a.80-100, A
// b.Untitled
// 170-89, B
// c.60-69, C
// d.50-59, D
// e.0-49, F
let score = 75;

if (score >= 80 && score <= 100) {
  console.log("Grade A");
} else if (score >= 70) {
  console.log("Grade B");
} else if (score >= 60) {
  console.log("Grade C");
} else if (score >= 50) {
  console.log("Grade D");
} else {
  console.log("Grade F");
}

// 6. Write a program which tells the number of days in a month.
let month = "February";

if (month === "February") {
  console.log("28 or 29 days");
} else if (
  month === "April" || month === "June" ||
  month === "September" || month === "November"
) {
  console.log("30 days");
} else {
  console.log("31 days");
}

// 7. Create a human readable time format using the Date time object
// a.YYYY-MM-DD HH:mm
// b.DD-MM-YYYY HH:mm
// c.DD/MM/YYYY HH:mm
let now = new Date();

let yyyy = now.getFullYear();
let mm = String(now.getMonth() + 1).padStart(2, "0");
let dd = String(now.getDate()).padStart(2, "0");
let hh = String(now.getHours()).padStart(2, "0");
let min = String(now.getMinutes()).padStart(2, "0");

console.log(`${yyyy}-${mm}-${dd} ${hh}:${min}`);
console.log(`${dd}-${mm}-${yyyy} ${hh}:${min}`);
console.log(`${dd}/${mm}/${yyyy} ${hh}:${min}`);

// 8. Suppose 1 dollar is equal to 82.23 Indian rupee, create a program which converts dollars to rupees.
let dollar = 10;
let rupeeRate = 82.23;

let rupees = dollar * rupeeRate;
console.log(rupees);

// 9. Write a program to print unit digit of a given number.
// Input : 6693
// Output : 3
let number = 6693;
let unitDigit = number % 10;

console.log(unitDigit);

// 10. Write a program to find the area of the circle. Take radius of circle from user as input and print the result in below given format.
// Expected output format – “Area of circle is A having the radius R”. Replace A with area  & R with radius
let radius = 7;
let area = Math.PI * radius * radius;

console.log(`Area of circle is ${area} having the radius ${radius}`);

// COMPLETE ASSIGNMENT 34