import { lt_textToMorse,lt_morseToText } from "./lookupTable.js";

const inputField_translator = document.getElementById("translate-input");
const outputField_translator = document.getElementById("translate-output");
const button_switchMode = document.getElementById("button-switchMode");

const input_setting_letterSeparator = document.getElementById("input-setting-letterSeparator");
const input_setting_wordSeparator = document.getElementById("input-setting-wordSeparator");

let morse_wordSeparator = "//";
let morse_letterSeparator = "/";

input_setting_wordSeparator.value = morse_wordSeparator;
input_setting_letterSeparator.value = morse_letterSeparator;

button_switchMode.onclick = ()=> TogleModes();

inputField_translator.addEventListener("input",()=> Translate());
input_setting_letterSeparator.addEventListener("input",()=>Translate());
input_setting_wordSeparator.addEventListener("input",()=>Translate());

let mode = false; //0 = T->M; 1 = M->T

function TogleModes(){
    mode = !mode;
    inputField_translator.value = outputField_translator.innerHTML;
    Translate();
}

function Translate(){
    morse_wordSeparator = input_setting_wordSeparator.value;
    morse_letterSeparator = input_setting_letterSeparator.value;

    let textToTranslate = inputField_translator.value;

    outputField_translator.innerHTML = mode?MorseToText(textToTranslate):TextToMorse(textToTranslate);
}

function TextToMorse(textToTranslate){
    let words = textToTranslate.split(" ");

    words = words.filter(function(word){return word != ""}); //odfiltruje prázdné slova
    
    let translatedText = "";

    for(let i = 0; i < words.length ; i++){
        
        translatedText += TextWordsToMorse(words[i]);
        translatedText += i != words.length-1 ? morse_wordSeparator:"";
    }
    
    return translatedText;
}
function TextWordsToMorse(word){
    let letters = word.split("");
    
    let translatedText = "";
    
    for(let i = 0 ; i < letters.length ; i++){
        let translatedLetter = lt_textToMorse[letters[i]];
        if(translatedLetter === undefined)continue;
        translatedText += lt_textToMorse[letters[i]];
        translatedText += i != letters.length-1 ? morse_letterSeparator:"";

    }
    return translatedText;
}

function MorseToText(morseToTranslate){
    let words = morseToTranslate.split(morse_wordSeparator);

    let translatedText = "";

    for(let i = 0; i < words.length ; i++){
        translatedText += MorseWordsToText(words[i]);
        translatedText += i != words.length-1 ? " ":"";
    }
    
    return translatedText;
}
function MorseWordsToText(word){
    let letter = word.split(morse_letterSeparator);
    
    let translatedText = "";
    
    for(let i = 0 ; i < letter.length ; i++){
        let translatedLatter = lt_morseToText[letter[i]]; 
        translatedText += translatedLatter != undefined? translatedLatter:"";
    }
    return translatedText;
}