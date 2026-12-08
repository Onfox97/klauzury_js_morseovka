import { lt_textToMorse } from "./lookupTable.js";
import { IsPlaying, PlayMorse, StopMorse } from "./morseToSound.js";

const container = document.getElementById("sheet-content");

const button_sortAlphabet = document.getElementById("sort-alphabet");
const button_sortByMorse = document.getElementById("sort-byMorse");
const input_slider_playSpeed = document.getElementById("input-slider-playSpeed");
const input_number_playSpeed = document.getElementById("input-number-playSpeed");

button_sortAlphabet.onclick = ()=> DisplayAlphabetical();
button_sortByMorse.onclick = ()=>  DisplayByMorse();

input_slider_playSpeed.onchange = ()=>
{
    input_number_playSpeed.value = input_slider_playSpeed.value;
}
input_number_playSpeed.onchange = ()=>
{
    input_slider_playSpeed.value = input_number_playSpeed.value;
}




DisplayAlphabetical();

//vytvoří řádek cheat sheetu
function SetLine(char,morse)
{
    const row = document.createElement("div");

    const p1 = document.createElement("p");
    p1.innerHTML = char;

    const p2 = document.createElement("p");
    p2.innerHTML = morse;

    const btn = document.createElement("button");
    btn.innerHTML = "Play";

    btn.addEventListener("click", () => {
        if(IsPlaying()) StopMorse();
        else PlayMorse(morse,"/","//",input_number_playSpeed.value);
    });

    row.append(p1, p2, btn);
    container.appendChild(row);
}

function DisplayAlphabetical() {
    container.innerHTML = "";

    const sorted = [...lt_textToMorse].sort(([a], [b]) => a.localeCompare(b));

    sorted.forEach(([char, morse]) => SetLine(char, morse));
}

function DisplayByMorse() {
    container.innerHTML = "";

    [...lt_textToMorse].forEach(([char, morse]) => SetLine(char, morse));
}