import * as training from "./training.js";
import { GetRandomChar, GetRandomMorse, lt_morseToText, lt_textToMorse } from "./lookupTable.js";

const div_settings = document.getElementById("div-settings");
const div_training = document.getElementById("div-training");

const in_settings_type_quiz = document.getElementById("settings-type-quiz");
const in_settings_type_typing = document.getElementById("settings-type-typing");
const in_settings_toMorse = document.getElementById("settings-toMorse");
const in_settings_toText = document.getElementById("settings-toText");
const in_settings_listening = document.getElementById("settings-listening");
const in_settings_level = document.getElementById("settings-level");
in_settings_level.max = lt_morseToText.size; 
const in_settings_quiz_dificulty = document.getElementById("settings-quiz-difficulty");
in_settings_quiz_dificulty.max =  lt_morseToText.size;


const elements_setting_charMode = Array.from(document.getElementsByClassName("settings-char"))
console.log(elements_setting_charMode);

const button_start = document.getElementById("button-start");
button_start.onclick = ()=>Start();




let _mode = "";

const button_mode_char =  document.getElementById("button-mode-char");
const button_mode_word =  document.getElementById("button-mode-word");
const button_mode_sentence =  document.getElementById("button-mode-sentence");

button_mode_char.onclick =()=>SetMode("char");
button_mode_word.onclick = ()=>SetMode("word");
button_mode_sentence.onclick =()=>SetMode("sentence")

function SetMode(mode)
{
    _mode = mode;

    switch(mode)
    {
        case "char":
            elements_setting_charMode.forEach(element => {
                element.classList.add("options");
                element.classList.remove("hidden");
            });
            break;
        case "word":
            elements_setting_charMode.forEach(element => {
                element.classList.remove("options");
                element.classList.add("hidden");
            });
            break;
        case "sentence":
            elements_setting_charMode.forEach(element => {

                element.classList.remove("options");
                element.classList.add("hidden");
            });
            break;
    }
}

function Start()
{
    if(_mode == "") return;
    let settings = {
        "mode" : _mode,
        "level" : in_settings_level.value,
        "listening" : in_settings_listening.checked,
        "toMorse" : in_settings_toMorse.checked,
        "toText" : in_settings_toText.checked,
        "form-quiz" : in_settings_type_quiz.checked,
        "form-typing" : in_settings_type_typing.checked
    }
    
    div_settings.classList.add("hidden");
    div_training.classList.remove("hidden");

    training.Start(settings);
}