
// Ex: 1
function google(num) {
    if (num % 3 == 0) {
        console.log("goo");
        
    } else if (num % 5 == 0) {
        console.log("gle");
        
    } else if (num % 5 && num % 3 == 0) {
        console.log("google");
        
    } else if (num % 5 && num % 3 != 0) {
        console.log(num);
        
    }
}


// Ex: 2
function findNum(num) {
    for (let i=1; i<=num; i++) {
        if (i%2 == 0) {
            console.log(i);
            
        }
    }
}

// findNum(20)


// Ex: 3
function primeNum() {
    for (let i=2; i<=20; i++) {
        if (i == 2) {
            console.log(i);
            
        }

        if (i%2 != 0 && i%3 != 0) {
            console.log(i);
            
        }
    }
}

// primeNum()


// Ex: 4
const person1 = {
    name: "akwa",
    age: 12
}

const person2 = {
    name: "akwa",
    age: 12
}

const car1 = {
    brand: "Honda",
    license: "1234",
    owner: person1.name,
    location: {
        latitude: "7.51933",
        longtitude: "98.338089"
    }
}


const car2 = {
    brand: "Isuzu",
    license: "4321",
    owner: person2.name,
    location: {
        latitude: "7.51933",
        longtitude: "98.338089"
    }
}


function myCar(person, car) {
    console.log(`License: ${car.license}\n
                 Owner: ${car.owner}\n
                 Location ${car.location.latitude} / ${car.location.longtitude}`);
    
}


const CAR = [car1, car2]


// Ex: 5
score = [60, 82, 20, 98, 39]

function countGrade(score) {
    A = 0
    B = 0
    C = 0
    D = 0
    F = 0
    for (let i of score) {
        if (i < 50) {
            F++
        } else if (i > 50 && i <= 59) {
            D++
        } else if (i > 59 && i <= 69) {
            C++
        } else if (i > 69 && i <= 79) {
            B++
        } else {
            A++
        }
    }

    console.log(`A: ${A}`, `B: ${B}`, `C: ${C}`, `D: ${D}`, `F: ${F}`)
}

// countGrade(score)


// Ex: 6
// const students = [
//     {
//         name: "A",
//         score: 63
//     },
//     {
//         name: "B",
//         score: 79
//     },
//     {
//         name: "C",
//         score: 46
//     },
//     {
//         name: "D",
//         score: 90
//     },
//     {
//         name: "E",
//         score: 18
//     },
// ]



function gradeAvgCal(students) {
    sum = students.reduce((sum, value) => sum + value.score, 0)
    return  sum / students.length
}

function gradeAvgCal_2(students) {
    sum = students.map(std => std.score)
    sum = sum.reduce((sum, value) => sum + value, 0)
    return sum / students.length
}

// console.log(gradeAvgCal_2(students));


let numbers = '["1", "2", "3", "4"]'
// console.log(JSON.parse(numbers));



// Ex: 7
let students = [
    {id: 1, name: "akwa", score: 0},
    {id: 2, name: "billy", score: 11},
    {id: 3, name: "kawa", score: 12},
    {id: 4, name: "libly", score: 13},
    {id: 5, name: "waka", score: 2},
]



function setStudent(studetns) {
    student = new Map()
    for (let i of students) {
        student.set({"id": i.id, "name": i.name, "score": i.score, "key": i.id, "value": i.name, "text": `${i.name}[${i.score}]`})
    }

    return [student]

}

// console.log(setStudent(students));



// Ex: 8
const obj1 = {name: 'akwa', age: 19}
const obj2 = {hasCar: true}
const obj3 = {isAdmin: false}



function objectMerge(...objs) {
    let merge = {}

    for (let obj of objs) {
        console.log(merge)
        merge = { ...merge, ...obj}
    }
    console.log(merge)

    // const result = objs.reduce((prev, obj) => ({ ...prev, ...obj }), {})
    // console.log(result)

    // for (let i of obj) {
    //     merge = {...merge, }
        
    // }
    // console.log(merge);
    
}

// objectMerge(obj1, obj2, obj3)
// console.log(objectMerge(obj1, obj2, obj3))



// Ex: 9


function microwave(food, time) {
    if (time >= 1) {
        let interval = setInterval(() => {
            console.log(time);
            time--            
            
            if (time == 0) {
                clearInterval(interval)
                console.log(`Cooked ${food}`);
            }
        }, 1000);

    }
    return new Promise((res, rej) => {
        if (!time || time < 1) {
            rej("Promise Error...")

        }
        res("Start Cooking...")
    })
}

// microwave("Egg", 0).then(res => console.log(res)).catch(err => console.log(err))


// Ex: 10
function microwave2(food, time) {
    if (time >= 1) {
        let interval = setInterval(() => {
            console.log(time);
            time--            
            
            if (time == 0) {
                clearInterval(interval)
                console.log(`Cooked ${food}`);
                console.log("We've got our food");
                
            }
        }, 1000);

    }
    return new Promise((res, rej) => {
        if (!time || time < 1) {
            rej("Promise Error...")

        }
        res("Start Cooking...")
    })
}
async function callMicrowave(food, time) {
    try {
        console.log("We are microwaving food");
        response = await microwave2(food, time)
        console.log(response);
        
    } catch (error) {
        console.log(error);
        
    }
}

callMicrowave("Meat", 5)