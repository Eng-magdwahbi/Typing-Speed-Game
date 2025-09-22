// Tranings
/*
[1] Save Score To Local Storage With Date done
[2] Choose Level From Select Box 
[3] Break The Logic To More Function done
[4] Choose Array Of Words For Evrey Level 
[5] Write Game Instruction With Dynamic Values  
[6] Add Three Seconds For The First Word  
*/

// Array Of Words

const words = [
  "Hello",
  "Programming",
  "Code",
  "Javascript",
  "Town",
  "Country",
  "Testing",
  "YouTube",
  "Linkedin",
  "Twitter",
  "Github",
  "Leetcode",
  "Internet",
  "Python",
  "Scala",
  "Destructuring",
  "Paradign",
  "Styling",
  "Casecade",
  "Coding",
  "Funny",
  "Working",
  "Runner",
  "Task",
  "Rust",
  "Playing",
  "Dependencies",
  "Magd",
  "Wahbi",
  "Fuke u",
];

// setting Levels
const lvls = {
  Easy: 6,
  Normal: 4,
  Hard: 2,
};

// Defult Level
let defultLevelName = "Normal"; // Change Level From Here
let defultLevelSeconds = lvls[defultLevelName];

// Catch Selector
let startButton = document.querySelector(".start");
let lvlNameSpan = document.querySelector(".message .lvl");
let secondsSpan = document.querySelector(".message .seconds");
let theWord = document.querySelector(".the-word");
let upComingWords = document.querySelector(".upcoming-word");
let input = document.querySelector(".input");
let timeLeftSpan = document.querySelector(".time span");
let scoreGot = document.querySelector(".score .got");
let scoreTotal = document.querySelector(".score .total");
let finishMsg = document.querySelector(".finish");

// Setting Level Name + Seconds + Score

lvlNameSpan.innerHTML = defultLevelName;
secondsSpan.innerHTML = defultLevelSeconds;
timeLeftSpan.innerHTML = defultLevelSeconds;
scoreTotal.innerHTML = words.length;

// Disable Paste Event
input.onpaste = function () {
  return false;
};
// Start Game
startButton.onclick = function () {
  this.remove();
  input.focus();
  // Genrate Word Function
  genWords();
};

function genWords() {
  // Get Random Word From Array
  let randomWord = words[Math.floor(Math.random() * words.length)];
  // Get Word Index
  let wordIndex = words.indexOf(randomWord);
  // Remove Word From Array
  words.splice(wordIndex, 1);
  // Show The Random Word
  theWord.innerHTML = randomWord;
  // Empty UpComing Words
  upComingWords.innerHTML = "";
  //Generate UpComing Words
  for (let i = 0; i < words.length; i++) {
    // Create Div Element
    let div = document.createElement("div");
    let txt = document.createTextNode(words[i]);
    div.appendChild(txt);
    upComingWords.appendChild(div);
  }
  // Call Start Play Function
  startPlay();
}

function startPlay() {
  timeLeftSpan.innerHTML = defultLevelSeconds;
  let start = setInterval(() => {
    timeLeftSpan.innerHTML--;
    if (timeLeftSpan.innerHTML === "0") {
      // Stop Time
      clearInterval(start);
      // Compare Words
      if (
        theWord.innerHTML.toLocaleLowerCase() ===
        input.value.toLocaleLowerCase()
      ) {
        // Empty Input Field
        input.value = "";
        // Increase Score
        scoreGot.innerHTML++;
        if (words.length > 0) {
          // Call Generate Word Function
          genWords();
        } else {
          let span = document.createElement("span");
          span.className = "good";
          let spanText = document.createTextNode("You Win !!!😍");
          span.appendChild(spanText);
          finishMsg.appendChild(span);
          // Remove UpComing Words Box
          upComingWords.remove();
        }
      } else {
        let span = document.createElement("span");
        span.className = "bad";
        let spanText = document.createTextNode("Game Over 😥😥");
        span.appendChild(spanText);
        finishMsg.appendChild(span);
      }
    }
  }, 1000);
  addScoreToLocalStorage();
}
// Save Score To Local Storage With Date
function addScoreToLocalStorage() {
  let date = new Date();
  let score = JSON.stringify(scoreGot.innerHTML);
  // Add Data To Local Storage
  window.localStorage.setItem("date", date);
  window.localStorage.setItem("scoreTotal", score);
}
