let numberLines, numberColumns;
let saved = 0;
let onePush = 0, onePushchooseCard = 0;
const Symbols = ["😀", "😁", "😂", "🤣" , "😍", "😘",
     "🤩", "❤️", "💙", "💕", "🤬", "😱", "🥺", "😬", "😴", "🫠",
    "👍", "👌", "💪", "👀", "🌟", "💯", "🍀", "🔥", "🌈", "🍔",
"☕", "🐶", "🎵", "🚀", "🦄", "😎"];

let firstSymbol = "🟩";
let twoSymbols = 0;
let doublingSymbols = [];
let doublingSymbols_copy = [];
let chosenIndex = [];
let firstPush = 0;

function opacityCard(element) {
    document.getElementById(element).classList.add("active");
}

function doublingSymbol(inputOne, inputTwo) {
    const symbolLength = inputOne * inputTwo / 2;
    let e = 0;
    for (let i = 1; i <= 2; ++i) {
        for (let j = 0; j < symbolLength; ++j) {
            doublingSymbols[e] = Symbols[j]; 
            ++e;
        }
    }
}

function chosenSymbol(doublingSymbols2) {
    const currentSymbol1 = Math.floor(Math.random() * doublingSymbols2.length);
    return currentSymbol1;
}

function opacityZero() {
    document.getElementById("sizeGridLines").classList.add("active");
    document.getElementById("sizeGridColumns").classList.add("active");
    document.getElementById("createGrid").classList.add("active");
}

function chooseCard() {
    if (onePushchooseCard === 0) {
    const idValueLines = document.getElementById("sizeGridLines").value;
    const idValueColumns = document.getElementById("sizeGridColumns").value;
    const numberOfGameCardsChosen = idValueLines * idValueColumns;
    chosenIndex.length = numberOfGameCardsChosen;
    ++onePushchooseCard;
    }
    const chosen = Math.floor(Math.random() * chosenIndex.length);
    chosenIndex.splice(chosen, 1);     
    return chosen;   
}

function createGridButton() {   
    numberLines = document.getElementById("sizeGridLines").value;
    numberColumns = document.getElementById("sizeGridColumns").value;
    if (numberLines * numberColumns % 2 != 0) {
        document.getElementById("error").classList.add("active");
        opacityZero();
    }
    if (onePush === 0 && numberLines * numberColumns % 2 == 0) {
        opacityZero();
        doublingSymbol(numberLines, numberColumns);
        const randomIndex = chosenSymbol(doublingSymbols);
        console.log(randomIndex);
        const currentSymbol1 = doublingSymbols[randomIndex];
        console.log(currentSymbol1);
        let currentSymbol;
        let chosenCard = [];
        for (let i = 0; i < 2; ++i) {
            chosenCard[i] = chooseCard();
            console.log(chosenCard[i]);
        }
        for (let i = 0; i < numberLines; ++i) {
            for (let j = 0; j < numberColumns; ++j) {
                for (let card of chosenCard) {
                    if (card === saved) {   
                        currentSymbol = currentSymbol1;
                        console.log(card);
                        break;
                    }else if (card !== saved){
                        currentSymbol = firstSymbol;
                    }
                }
            document.getElementById("container").innerHTML += 
            `<button type="button"
            class="gameCard" id="${saved}"  
            onclick="pushButton(${saved},'${currentSymbol}');"></button>`;
            opacityCard(saved);
            addFirstSymbol(saved);
            ++saved;
            }
            document.getElementById("container").innerHTML += `<br>`;
        }
        ++onePush;
    }    
}

function pushButton(elementId, elementId2) {
    if (document.getElementById(elementId).classList.contains("btn-warning")){
        document.getElementById(elementId).classList.remove("btn-warning");
        document.getElementById(elementId).classList.add("btn-primary");
        document.getElementById(elementId).innerHTML = `<span id="myEmoji" 
        class="emoji">🟩</span>`;
        console.log("remove");
    }    
    else {
        document.getElementById(elementId).classList.remove("btn-primary")
        document.getElementById(elementId).classList.add("btn-warning");
        rotate(elementId, elementId2);
        console.log("add");
        return elementId2;
    }
}

function rotate(elementId, elementId2) {
    document.getElementById(elementId).innerHTML = elementId2;
}

function addFirstSymbol(element) {
    document.getElementById(element).innerHTML = `<span id="myEmoji" 
    class="emoji">🟩</span>`;
}

function reAddFirstSymbol(elementId) {
    console.log(document.getElementById(elementId));
     document.getElementById(elementId).innerHTML = `<span id="myEmoji" 
    class="emoji">🟩</span>`;
}

function removeCard(elementId, elementId2) {
    if (elementId !== 0) return;
    return (document.getElementById(elementId).classList.remove("active"));
}

function twoOpenedCards(elementId, elementId2) {
    for (let i = 0; i < doublingSymbols.length; ++i) {
        if (pushButton(elementId, elementId2) == doublingSymbols[i]) {
        }
    } 
}
