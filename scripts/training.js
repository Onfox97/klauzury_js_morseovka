import { GetRandomChar, GetRandomMorse, lt_morseToText, lt_textToMorse } from "./lookupTable.js";
import { IsPlaying, PlayMorse, StopMorse } from "./morseToSound.js";
import { MorseToText, TextToMorse } from "./morseTranslator.js";
import { DisplayStats } from "./statDisplay.js";

const p_question = document.getElementById("p-question");
const button_question_sound = document.getElementById("button-question-sound");
const p_correctAnwsers = document.getElementById("p-correctAnwsers");
const p_incorrectAnwsers = document.getElementById("p-incorrectAnwsers");

const div_typing_anwsers = document.getElementById("div-quiz-typingAnwsers");
const div_quiz_amwsers = document.getElementById("div-quiz-anwsers");
const div_input_typing_morse = document.getElementById("div-input-typing-morse");

const button_quiz_typing_submit = document.getElementById("button-quiz-typing-submitAnwser");
const input_quiz_typin = document.getElementById("input-quiz-typingAnwser");

document.getElementById("input-typing-dot").onclick = ()=>
{
    input_quiz_typin.value += ".";
}
document.getElementById("input-typing-dash").onclick = ()=>
{
    input_quiz_typin.value += "-";
}
document.getElementById("input-typing-slash").onclick = ()=>
{
    input_quiz_typin.value += "/";
}
document.getElementById("input-typing-del").onclick = ()=>
{
    input_quiz_typin.value = input_quiz_typin.value.slice(0,-1);
}

let quizDifficulty = 3;

let anwsers_correct = 0;
let anwsers_incorrect = 0;

let anwser_correct;
let has_anwsered;

let data_questions;

let question_char;

let stats ;



async function waitUntil(condition) {
  return new Promise((resolve) => { const interval = setInterval(() => {
      if (condition()) {
        clearInterval(interval);
        resolve();
      }
    }, 100); 
  });
}

function RecordStat(ch, isCorrect)
{
    let target = isCorrect ? stats.correct : stats.incorrect;

    if(!stats.list.includes(ch)) stats.list.push(ch);

    if(target[ch] == undefined) target[ch] = 0;
    target[ch]++;

    stats.count++;
    if(isCorrect) stats.count_correct++;
}

function SubmitAnwser(anwser)
{
    has_anwsered = true;

    input_quiz_typin.value = "";
    
    if(anwser == anwser_correct)
    {
        IncrementCorrect();
    }
    else
    {
        IncrementIncorrect();
    }

    div_input_typing_morse.classList.remove("options");
    div_input_typing_morse.classList.add("hidden");
}

function SubmitLongAnwser(anwser, isMorse)
{
    let chars_anwser_correct;
    let chars_anwser;

    if(isMorse)
    {
        chars_anwser_correct = MorseToText(anwser_correct, "/", "//").split("");
        chars_anwser = MorseToText(anwser, "/", "//").split("");
    }
    else
    {
        chars_anwser_correct = anwser_correct.split("");
        chars_anwser = anwser.split("");
    }


    for(let i = 0; i < chars_anwser_correct.length; i++)
    {
        let ch = chars_anwser_correct[i];
        let target = (ch == chars_anwser[i]) ? stats.correct : stats.incorrect;
        
        if(ch == chars_anwser[i])
        {
            target = stats.correct;
            stats.count_correct++;
        }
        else
        {
            target = stats.incorrect;
        }
        
        if(!stats.list.includes(ch)) stats.list.push(ch);

        if(target[ch] == undefined)
        {
            target[ch] = 0;
        }
        target[ch]++;
        stats.count++;
    }

    console.log(stats)
}
function IncrementCorrect()
{
    anwsers_correct++;
    p_correctAnwsers.innerHTML = anwsers_correct;
}
function IncrementIncorrect()
{
    anwsers_incorrect++;
    p_incorrectAnwsers.innerHTML = anwsers_incorrect;
}
async function QuestionLoop(settings)
{
    let valid = false;
    do{
        switch(Math.round(Math.random()*2))
        {
            case(0):
                if(settings["form-quiz"])
                {
                    MakeMultipleAnwserQuiz(settings);
                    valid = true;
                }
                break;
            case(1):
                if(settings["form-typing"])
                {
                    MakeTypingQuiz(settings);
                    valid = true;
                }
                break;
        }
    }while(!valid);

    has_anwsered = false;
    let startTime = performance.now();
    
    await waitUntil(()=>{return has_anwsered});

    stats.time.push(performance.now() - startTime);

    QuestionLoop(settings);
}

function MakeMultipleAnwserQuiz(settings)
{
    let made = true;
    do{
        switch(Math.round(Math.random()*3))
        {
            case(0):
                if(!settings["toMorse"]) continue;
                made = false;
                MakeMultipleAnwserQuiz_toMorse(settings);
                break;
            case(1):
                if(!settings["toText"]) continue;
                made = false;
                MakeMultipleAnwserQuiz_toText(settings);
                break;
            case(2):
                if(!settings["listening"]) continue;
                made = false;
                MakeMultipleAnwserQuiz_sound(settings);
                break;
        }
    }while(made)
}

function MakeMultipleAnwserQuiz_toMorse(settings)
{
    button_question_sound.classList.add("hidden");
    p_question.classList.remove("hidden");
    div_quiz_amwsers.classList.remove("hidden");
    div_typing_anwsers.classList.add("hidden");

    let buttons = new Array();
    let question = GetRandomChar(settings["level"]);
    p_question.innerHTML = question;

    anwser_correct =  lt_textToMorse.get(question);
    question_char = question;

    buttons.push(MakeAnwserButton(anwser_correct));

    for(let i = 0; i < quizDifficulty-1;i++)
    {
        buttons.push(MakeAnwserButton(GetRandomMorse(settings["level"])));
    }

    buttons.sort(()=>0.5-Math.random());

    div_quiz_amwsers.innerText = "";

    for(let i = 0; i < buttons.length;i++)
    {
        div_quiz_amwsers.appendChild(buttons[i]);
    }
}
function MakeMultipleAnwserQuiz_toText(settings)
{
    button_question_sound.classList.add("hidden");
    p_question.classList.remove("hidden");
    div_quiz_amwsers.classList.remove("hidden");
    div_typing_anwsers.classList.add("hidden");

    let buttons = new Array();
    let question = GetRandomMorse(settings["level"]);
    p_question.innerHTML = question;


    anwser_correct =  lt_morseToText.get(question);
    question_char = anwser_correct;

    buttons.push(MakeAnwserButton(anwser_correct));

    for(let i = 0; i < quizDifficulty-1;i++)
    {
        buttons.push(MakeAnwserButton(GetRandomChar(settings["level"])));
    }

    buttons.sort(()=>0.5-Math.random());
    
    div_quiz_amwsers.innerText = "";
    for(let i = 0; i < buttons.length;i++)
    {
        div_quiz_amwsers.appendChild(buttons[i]);
    }
}

function MakeMultipleAnwserQuiz_sound(settings)
{
    button_question_sound.classList.remove("hidden");
    p_question.classList.add("hidden");

    div_quiz_amwsers.classList.remove("hidden");
    div_typing_anwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("typingAnwsers");

    let buttons = new Array();
    let question = GetRandomMorse(settings["level"]);

    button_question_sound.onclick = ()=>PlayMorse(question,"/","//",settings["play-speed"]);


    anwser_correct =  lt_morseToText.get(question);
    question_char = anwser_correct;

    buttons.push(MakeAnwserButton(anwser_correct));

    for(let i = 0; i < quizDifficulty-1;i++)
    {
        buttons.push(MakeAnwserButton(GetRandomChar(settings["level"])));
    }


    buttons.sort(()=>0.5-Math.random());
    div_quiz_amwsers.innerText = "";

    for(let i = 0; i < buttons.length;i++)
    {
        div_quiz_amwsers.appendChild(buttons[i]);
    }


}

function MakeTypingQuiz(settings)
{
    let made = true;
    do{
        switch(Math.round(Math.random()*3))
        {
            case(0):
                if(!settings["toMorse"]) continue;
                made = false;
                MakeTypingQuiz_toMorse(settings);
                break;
            case(1):
                if(!settings["toText"]) continue;
                made = false;
                MakeTypingQuiz_toText(settings);
                break;
            case(2):
                if(!settings["listening"]) continue;
                made = false;
                MakeTypingQuiz_sound(settings);
                break;
        }
    }while(made)

    
}

function MakeTypingQuiz_toMorse(settings)
{
    button_question_sound.classList.add("hidden");
    p_question.classList.remove("hidden");
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("hidden");
    div_input_typing_morse.classList.remove("hidden");
    div_input_typing_morse.classList.add("options");

    let question = GetQuestion(settings);
    p_question.innerHTML = question;

    anwser_correct =TextToMorse(question,"/","//");

    button_quiz_typing_submit.onclick = ()=>
    {
        SubmitLongAnwser(input_quiz_typin.value,true);
        SubmitAnwser(input_quiz_typin.value);
    }
}

//vrátí náhodnou otázku
function GetQuestion(settings){
    if(settings["mode"] == "char") return GetRandomChar(settings["level"]);

    //vyfiltruje otázky dle délky

    return data_questions[Math.floor(Math.random() * data_questions.length)];
}

function MakeTypingQuiz_toText(settings)
{
    button_question_sound.classList.add("hidden");
    p_question.classList.remove("hidden");
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("hidden");

    let question = TextToMorse(GetQuestion(settings),"/","//");
    p_question.innerHTML = question;

    anwser_correct = MorseToText(question,"/","//");

    button_quiz_typing_submit.onclick = ()=>
    {
        SubmitLongAnwser(input_quiz_typin.value,false);
        SubmitAnwser(input_quiz_typin.value);
    }
}

function MakeTypingQuiz_sound(settings)
{
    //zobrazit srávné gui
    button_question_sound.classList.remove("hidden");
    p_question.classList.add("hidden");
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("hidden");

    //získání otázky a odpovědi
    let question = TextToMorse(GetQuestion(settings),"/","//");

    anwser_correct = MorseToText(question,"/","//");
    
    //tlačítko na přehrání zvuku
    let playSpeed = settings["play-speed"];
    PlayMorse(question,"/","//",playSpeed)
    button_question_sound.onclick = ()=>
    {
        if(IsPlaying()) StopMorse();
        else PlayMorse(question,"/","//",playSpeed);
    }

    //tlačítko na odpověď
    button_quiz_typing_submit.onclick = ()=>
    {
        SubmitLongAnwser(input_quiz_typin.value,false);
        SubmitAnwser(input_quiz_typin.value);
    }
}

function MakeAnwserButton(anwser)
{
    let button = document.createElement("button");
    button.innerHTML = anwser;
    button.onclick = ()=>
    {
        RecordStat(question_char, anwser == anwser_correct);
        SubmitAnwser(anwser);
    };

    return button;
}

async function LoadQuestionData(settings) {
    let url;

    switch (settings["mode"]) {
        case "char":
            return null;
        case "word":
            url = "resources/slova.json";
            break;
        case "sentence":
            url = "resources/vety.json";
            break;
        default:
            throw new Error("Neznámý režim: " + settings["mode"]);
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Načtení selhalo: " + response.status);
    }

    let data = await response.json();
    //odfiltrujem data podle počtu znaků
    let data_filtered = data.filter(t => t.length <= settings["maxWordLength"]);
   
    return data_filtered;
}

export async function Start(settings)
{
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("typingAnwsers");

    anwser_correct = 0;
    anwsers_incorrect = 0;

    data_questions = await LoadQuestionData(settings)

    if(data_questions!= null && data_questions.length == 0)
    {
        End();
        return;
    }

    stats = {correct:{}, incorrect:{},list:[], count:0, count_correct:0,time:[]};
    QuestionLoop(settings);
}

export function End()
{
    DisplayStats(stats);
}