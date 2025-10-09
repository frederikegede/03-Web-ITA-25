// 02 Startup Name Generator
// Array 1: First part of the startup name
const firstWords = ["Tech", "Inno", "Smart", "Blue", "Next", "Bright", "Quantum", "Rapid", "Future", "Digital"];
// Array 2: Second part of the startup name
const secondWords = ["Vision", "Solutions", "Systems", "Works", "Dynamics", "Hub", "Network", "Innovations", "Labs", "Path"];

function getStartupName() {

    const firstWordRandom = Math.floor(Math.random() * firstWords.length);
    const secondWordsRandom = Math.floor(Math.random() * secondWords.length);

    const firstWordForCombine = firstWords [firstWordRandom];
    const secondWordForCombine = secondWords [secondWordsRandom];

    const startupName = `${firstWordForCombine} ${secondWordForCombine}`
    return `${startupName}`;
}

console.log(getStartupName());

// https://www.w3schools.com/js/js_random.asp har brugt denne hjemmeside for at finde ud af hvordan man bruger Math.floor og Math.random

//---------------------------------------------------------------------------

// 03 Treasure Hunter
// Level 1: Log how many moves there are in the island

// Level 2: For each move, log if treasure is found
function treasureMoves() {
    let island = ['-', '-', 'T', '-', '-'];
    console.log(`There are ${island.length} moves in the island`);

    let treasureCounter = 0;
    for (let i = 0; i < island.length; i++)
        if (island[i] === "T") {
            console.log(`Treasure found at move ${i + 1}`);
            treasureCounter++;
        } else {
            console.log(`no treasure found at move ${i + 1}...`)
        }
    return treasureCounter;
}

// Level 3: Log how many treasures there are in the island
console.log(`There were ${treasureMoves()} treasures in the island`);

//------------------------------------------------------------------------

// 04 Student Grades Analysis
// Create an array that holds 8 grades (integers between 0 and 100) representing the scores of different students - level 1
let studentGrades = ['99', '89', '79', '65', '40', '59', '73', '90']
// Log out how many grades there are - level 1
console.log(studentGrades.length)

/*Classify and log each grade into one of the following categories:
A if the grade is 90 or above.
B if the grade is between 80 and 89.
C if the grade is between 70 and 79.
D if the grade is between 60 and 69.
F if the grade is below 60. */
function whatLetterGrade(numberGrade) {
    const grade = Number(numberGrade);
    if (grade >= 90 && grade <= 100) {
        return "A"
    } else if (grade >= 80 && grade <= 89) {
        return "B"
    } else if (grade >= 70 && grade <= 79) {
        return "C"
    } else if (grade >= 60 && grade <= 70) {
        return "D"
    } else if (grade >= 0 && grade <= 59) {
        return "F"
    }
}

console.log(whatLetterGrade("82"))

// ----------------------------------------------------------------------

// 06 Dice Rolling Championship
let player1 = prompt("State your Name")
let player2 = prompt("State your Name")

console.log(`Welcome to the Dice Rolling Championship!
Player 1: ${player1} 
Player 2: ${player2}`)

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

prompt(`${player1} Is fate on your side... PRESS ENTER TO FIND OUT`)
console.log(`${player1} rolled and got: ${rollDice()}!`)
prompt(`${player2} Is fate on your side... PRESS ENTER TO FIND OUT`)
console.log(`${player2} rolled and got: ${rollDice()}!`)





