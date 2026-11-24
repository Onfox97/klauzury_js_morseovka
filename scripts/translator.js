import { PlayMorse } from "./morseToSound.js";
import { MorseToText, TextToMorse } from "./morseTranslator.js";

const inputField_translator = document.getElementById("translate-input");
const outputField_translator = document.getElementById("translate-output");
const button_switchMode = document.getElementById("button-switchMode");
const button_playMorse = document.getElementById("button-playMorse");

const input_setting_letterSeparator = document.getElementById("input-setting-letterSeparator");
const input_setting_wordSeparator = document.getElementById("input-setting-wordSeparator");

let morse_wordSeparator = "//";
let morse_letterSeparator = "/";

input_setting_wordSeparator.value = morse_wordSeparator;
input_setting_letterSeparator.value = morse_letterSeparator;

button_switchMode.onclick = ()=> TogleModes();
button_playMorse.addEventListener("pointerdown",()=>PlayMorseAudio());

inputField_translator.addEventListener("input",()=> Translate());
input_setting_letterSeparator.addEventListener("input",()=>Translate());
input_setting_wordSeparator.addEventListener("input",()=>Translate());

let mode = false; //0 = T->M; 1 = M->T

function TogleModes(){
    mode = !mode;
    inputField_translator.value = outputField_translator.innerHTML;
    Translate();
}

function PlayMorseAudio(){
    if(mode) return; //když je v outputu text, nepokračuj

    morse_wordSeparator = input_setting_wordSeparator.value;
    morse_letterSeparator = input_setting_letterSeparator.value;

    PlayMorse(
        outputField_translator.innerHTML,
        morse_letterSeparator,
        morse_wordSeparator,
        60
    );
}

function Translate(){
    morse_wordSeparator = input_setting_wordSeparator.value;
    morse_letterSeparator = input_setting_letterSeparator.value;

    let textToTranslate = inputField_translator.value;


    outputField_translator.innerHTML = mode?MorseToText(textToTranslate,morse_letterSeparator,morse_wordSeparator):TextToMorse(textToTranslate,morse_letterSeparator,morse_wordSeparator);
}