// We'll fill this step by step. Keep your console open!
console.log("JS loaded ✅");

// var school = "GIC";
// let year = 2025;
// const maxScore = 100;

// school = "GIS";
// year = 2026;
// maxScore = 90;

//after we reassign maxScore it will lead an error because maxScore is a const value which cannot be reassigned

// console.log(a);
// var a = 10;
 // this print the value is a is undefine

// try {
//   console.log(b);    
//   let b = 20;
// } catch (e) { console.log("b error:", e.message); }
// b is error because it cannot access 'b' before initialization

//The reason why var behave differently from let because var is a global scope which can be access anywhere throughout the function
//while let is a local scope which can be access only within function that it defined in

// function letterGrade(score) {
//     if(score >=90){
//         return "A";
//     }
//     else if (score >= 80 && score < 90){
//         return "B";
//     }
//     else if (score >=70 && score < 80){
//         return "C";
//     }
//     else if (score >=60 && score < 70){
//         return "D";
//     }
//     else{
//         return "F";
//     }
// }
// console.log("Grade(92) =", letterGrade(92)); // expect "A"

// function mood(emoji){
//     switch(emoji){
//         case ":)": return "happy";
//         case ":(": return "sad";
//         case ":|": return "neutral";
//         default: return "Unknown";
//     }
// }
// console.log(mood(":("));

// let sumFor = 0;
// for(let i = 1; i <= 5; i++){
//     sumFor = sumFor + i;
// }
// console.log(sumFor);

// let sumWhile = 0;
// let i = 0;
// while(i <= 5){
//     sumWhile = sumWhile + i;
//     i++;
// }
// console.log(sumWhile);

// const nums = [1,2,3,4,5];
// let sumOf = 0;
// for (let num of nums){
//     sumOf = sumOf + num;
// }
// console.log(sumOf);

// const scores = [88,95,62];
// scores.push(74);
// console.log(scores);
// scores.shift(88);
// console.log(scores);
// console.log(Math.max(...scores));
// function CheckScore(score){
//     return score >= 60
// }
// const passScore = scores.filter(CheckScore);
// console.log(passScore);

// function square1(n){
//     return n*n;
// }
// const square2 = function(n){
//     return n*n;
// }
// const square3 = (n) => n*n;
// console.log(square1(4), square2(4), square3(4));

// const student = { name: "Dana", score: 84 };
// student.passed = student.score>=60;

// function describeStudent(s) {
//     return s.passed ? "passed" : "failed";
// }
// console.log(describeStudent(student));

const output = document.getElementById("output");
const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn")
const list = document.getElementById("list");
const stats = document.getElementById("stats");

output.textContent = "Ready to practice DOM!";

const state = { students: [] };

function renderList() {
    list.innerHTML = ""; // Clear the list

    state.students.forEach((student, index) => {
        const li = document.createElement("li");

        const grade = student.score >= 60 ? "Pass" : "Fail";

        li.style.color = grade === "Pass" ? "green" : "red";

        const text = document.createTextNode(`${student.name} - ${student.score} - ${grade} `);
        li.appendChild(text);

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "removeBtn";

        removeBtn.onclick = function() {
            state.students.splice(index, 1);
            renderList();
        };

        li.appendChild(removeBtn);

        list.appendChild(li);
    });
}

function updateStats(){
    const count = state.students.length;
    const average = computeAverage(state.students);
    const pass = state.students.filter(s => s.score >= 60).length;
    const fail = count - pass;

    stats.textContent = `Count: ${count} | Avg: ${average} | Pass: ${pass} | Fail: ${fail}`;
}



addBtn.onclick = function(){
    let name = nameInput.value;
    let score = Number(scoreInput.value);
    if (name === "" || isNaN(score)) {
        alert("Please enter a valid name and score!");
        return; // stop function if invalid
    }
    if (isNaN(score)) {
        alert("Score must be a number!");
        return;
    }

    if (score < 0 || score > 100) {
        alert("Score must be between 0 and 100!");
        return;
    }
    state.students.push({
        name,score
    })
    renderList();
    updateStats();
}

clearBtn.onclick = function(){
    state.students = [];
    renderList();
    updateStats();
}

function computeAverage(arr){
    if(arr.length === 0) return 0; 

    let total = 0;
    for(let i = 0; i < arr.length; i++){
        total = total + arr[i].score;
    }

    return total / arr.length;
}


