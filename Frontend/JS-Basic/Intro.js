console.log("Hello World");


// Variable const is static and let is dynamic variable
let a = 49;
console.log(a);

a = 50
console.log(a);

const b = 50;
console.log(b);


let x = 10;
x = 1.5

let y = 20;
let z = x + y;
console.log(z);


// Use backtic for dynamic sentence
let c = "Hello";
let d = "World";
let e = `Say, ${c} ${d} ${a + z}`
console.log(e);

// Boolean variable
let nameChecked = true;
let phoneChecked = false;
console.log(`Name checked : ${nameChecked} Phone Checked : ${phoneChecked}`);
console.log(5 > 10);


// Type check 
let f = 10;
console.log(typeof(a));

let g = '10';
console.log(g);

let h = true;
console.log(h);


// Change type
console.log(String(f));
console.log(Number(g));
console.log(Boolean("true"));
console.log(String(h));

console.log(0 == false);

// Compare type and and value
console.log(0 === false);


// If / else
let accessAllowed;
let age = 10;
if (age > accessAllowed) {
    accessAllowed = true;
} else {
    accessAllowed = false;
}

let cannotAccess = (age < 18) ? false : true;
console.log(`Access allowed: ${accessAllowed}, Cannot access: ${cannotAccess}`);


// else if
let year = 2019;
if (year < 2019) {
    console.log("Too old");
    
} else if (year > 2019) {
    console.log("Too new");
    
} else {
    console.log("It's new year");
    
}

// AND OR
if (true && false) {
    console.log("1");
    
} else {
    console.log("2");
    
}

if (true || false) {
    console.log("1");
    
} else {
    console.log("2");
    
}


// Function
function showMessage(name) {
    let message = `Hello World ${name}`;
    console.log(message);
    
}

showMessage("akwa")

let name = "billy";
function showAny() {
    console.log(`Hello ${name}`);
    
}

function showMessageAndToUpper(message, toUpper=false) {
    toUpper ? console.log(message.toUpperCase()) : console.log(message);
    
}

function multiply(a, b) {
    return a * b;
}

console.log(multiply(3, 4));



// Expression function
let multiply = function(a, b) {
    return a * b
}

console.log(multiply(4, 5));


// Callback
function laodData(complete, error) {
    console.log("Loading Data");
    Math.random() >= 0.5 ? complete() : error(); 
    
}

let success = function() {
    console.log("success");
    
}

let failure = function() {
    console.log("failure");
    
}



// Loop
function testLoop(start, end, step) {
    for (let i = start; i<end; i+=step) {
        console.log(i);
        
    }
}

function testWhile(num) {
    let i = 0
    while (i < num) {
        console.log(i);
        i++
    }
}

function testBreakContinue(start, stop, leave, skip) {
    for (let i=start; i<stop; i++) {
        if (i == skip) {
            continue
        } else if (i == leave) {
            break
        }

        console.log(i);
        
    }
} 


// Reviver function
let schedule = `{
    "meetups": [
        {"title": "Conference", "date": "2017-11-30T12:00:00.000z"},
        {"title": "Birthday", "date": "2017-04-30T18:00:00.000z"}
    ]
}`

schedule = JSON.parse(schedule, (key, value) => {
    if (key == 'date') return new Date(value)
        return value
})

// console.log(schedule.meetups[0].date.getDate());
// console.log(typeof(schedule.meetups[0].date));



// Destructuring
let arr = ['akwa', 'billy', 'student']
let [firstname, ...rest] = arr
// console.log(firstname, arr[0], arr[1]);

let student = {
    firstname: "akwa",
    lastname: "billy",
    grade: 0
}



// Promise





