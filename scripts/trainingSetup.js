import * as training from "./training.js";
import { GetRandomChar, GetRandomMorse, lt_morseToText, lt_textToMorse } from "./lookupTable.js";

const div_settings = document.getElementById("div-settings");
const div_settings_rest = document.getElementById("div-settings-rest");
const div_training = document.getElementById("div-training");
const div_stats =    document.getElementById("div-stats");

const in_settings_type_quiz = document.getElementById("settings-type-quiz");
const in_settings_type_typing = document.getElementById("settings-type-typing");
const in_settings_toMorse = document.getElementById("settings-toMorse");
const in_settings_toText = document.getElementById("settings-toText");
const in_settings_listening = document.getElementById("settings-listening");
const input_maxWordLength = document.getElementById("input-number-maxWordLength");

const in_settings_level = document.getElementById("settings-level");
const in_settings_quiz_dificulty = document.getElementById("settings-quiz-difficulty");

const elements_setting_charMode = Array.from(document.getElementsByClassName("settings-char"))
const elements_longMode = Array.from(document.getElementsByClassName("settings-typing-long"));
const elements_setting_listening = Array.from(document.getElementsByClassName("settings-listening"));
const elements_setting_quiz = Array.from(document.getElementsByClassName("settings-quiz"));

const button_start = document.getElementById("button-start");
const button_end = document.getElementById("button-end");
const button_stats_goBack = document.getElementById("button-stats-goBack");

const input_slider_playSpeed = document.getElementById("input-slider-playSpeed");
const input_number_playSpeed = document.getElementById("input-number-playSpeed");

const button_mode_char =  document.getElementById("button-mode-char");
const button_mode_word =  document.getElementById("button-mode-word");
const button_mode_sentence =  document.getElementById("button-mode-sentence");

function IsOn(button)
{
    return button.getAttribute("aria-pressed") === "true";
}

document.querySelectorAll("button.toggle").forEach(button => {
    button.addEventListener("click", () => {
        button.setAttribute("aria-pressed", String(!IsOn(button)));
    });
});



in_settings_level.max = lt_morseToText.size; 
in_settings_quiz_dificulty.max =  lt_morseToText.size;

//nastavení tlačítek
button_start.onclick = ()=>Start();
button_end.onclick = ()=> End();
button_stats_goBack.onclick = ()=>EndStats();

//nastavení rychlosti přehrávání
input_slider_playSpeed.onchange = ()=>
{
    input_number_playSpeed.value = input_slider_playSpeed.value;
}
input_number_playSpeed.onchange = ()=>
{
    input_slider_playSpeed.value = input_number_playSpeed.value;
}

//zobrazení a skrytí listenink exkluziního nastavení
in_settings_listening.addEventListener("click", () =>
{
    elements_setting_listening.forEach(element => {
        element.classList.toggle("hidden", !IsOn(in_settings_listening));
    });
});

//zobrazení a skrytí quiz exkluzivního nastavení (počet odpovědí)
in_settings_type_quiz.addEventListener("click", () =>
{
    elements_setting_quiz.forEach(element => {
        element.classList.toggle("hidden", !IsOn(in_settings_type_quiz));
    });
});

//nastavení módu, zobrazení exkluzivního nastavení
let _mode = null;
button_mode_char.onclick = ()=>SetMode("char", button_mode_char);
button_mode_word.onclick = ()=>SetMode("word", button_mode_word);
button_mode_sentence.onclick = ()=>SetMode("sentence", button_mode_sentence);

function SetMode(mode, button)
{
    // listener "toggle" se spustí dřív, takže aria-pressed už je přepnuté;
    // pokud je tlačítko po kliknutí vypnuté, žádný mód není vybraný
    if(!IsOn(button)) mode = null;

    _mode = mode;
    div_settings_rest.classList.toggle("hidden", mode === null);
    if(mode === null) return;
    
    switch(mode)
    {
        case "char":
            button_mode_sentence.setAttribute("aria-pressed",false);
            button_mode_word.setAttribute("aria-pressed",false);

            elements_setting_charMode.forEach(element => {
                element.classList.add("options");
                element.classList.remove("hidden");
            });
            elements_longMode.forEach(element=>{
                element.classList.add("hidden");
            });
            break;
        case "word":
            button_mode_sentence.setAttribute("aria-pressed",false);
            button_mode_char.setAttribute("aria-pressed",false);

            elements_setting_charMode.forEach(element => {
                element.classList.remove("options");
                element.classList.add("hidden");
            });
            elements_longMode.forEach(element=>{
                element.classList.remove("hidden");
            });
            break;
        case "sentence":
            button_mode_word.setAttribute("aria-pressed",false);
            button_mode_char.setAttribute("aria-pressed",false);

            elements_setting_charMode.forEach(element => {

                element.classList.remove("options");
                element.classList.add("hidden");
            });
            elements_longMode.forEach(element=>{
                element.classList.remove("hidden");
            });
            break;
    }
}

function Start()
{
    if(_mode === null) return;

    let settings = {
        "mode" : _mode,
        "level" : in_settings_level.value,
        "listening" : IsOn(in_settings_listening),
        "toMorse" : IsOn(in_settings_toMorse),
        "toText" : IsOn(in_settings_toText),
        "form-quiz" : _mode=="char" ? IsOn(in_settings_type_quiz) : false,
        "form-typing" : _mode=="char" ? IsOn(in_settings_type_typing) : true,
        "play-speed" : input_number_playSpeed.value,
        "maxWordLength" : input_maxWordLength.value,
        "difficulty" : in_settings_quiz_dificulty.value
    }

    //check jestli můžeme začít
    if(settings["mode"] == "char")
    {
        if(!settings["form-quiz"] && !settings["form-typing"]) return;
        if(!settings["toMorse"] && !settings["listening"] && !settings["toText"]) return;
    }

    div_settings.classList.add("hidden");
    div_training.classList.remove("hidden");

    training.Start(settings);
}

function End()
{
    div_training.classList.add("hidden");
    div_stats.classList.remove("hidden");
    training.End()
}

function EndStats()
{
    div_settings.classList.remove("hidden");
    div_stats.classList.add("hidden");
}