import { GetRandomChar, GetRandomMorse, lt_morseToText, lt_textToMorse } from "./lookupTable.js";

const p_question = document.getElementById("p-question");
const p_correctAnwsers = document.getElementById("p-correctAnwsers");
const p_incorrectAnwsers = document.getElementById("p-incorrectAnwsers");

//NASTAVENI
const in_settings_level = document.getElementById("settings-level");
in_settings_level.max = lt_morseToText.size; 
const in_settings_quiz_dificulty = document.getElementById("settings-quiz-difficulty");
in_settings_quiz_dificulty.max =  lt_morseToText.size;

const in_settings_type_quiz = document.getElementById("settings-type-quiz");
const in_settings_type_typing = document.getElementById("settings-type-typing");
const in_settings_type_toMorse = document.getElementById("settings-type-toMorse");
const in_settings_type_toText = document.getElementById("settings-type-toText");

//OSTATNI,DUNNO

const div_settings = document.getElementById("div-settings");
const div_training = document.getElementById("div-training");

const div_typing_anwsers = document.getElementById("div-quiz-typingAnwsers");
const div_quiz_amwsers = document.getElementById("div-quiz-anwsers");

const button_quiz_typing_submit = document.getElementById("button-quiz-typing-submitAnwser");
const input_quiz_typin = document.getElementById("input-quiz-typingAnwser");

const button_start = document.getElementById("button-start");
button_start.onclick = ()=>Start();

let quizDifficulty = 3;
let level = Object.keys(lt_morseToText).length;


let anwsers_correct = 0;
let anwsers_incorrect = 0;

let anwser_correct;
let has_anwsered;



async function waitUntil(condition) {
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      if (condition()) {
        clearInterval(interval);
        resolve();
      }
    }, 100); 
  });
}

function SubmitAnwser(anwser)
{
    has_anwsered = true;

    console.log(anwser);
    console.log(anwser_correct);

    
    if(anwser == anwser_correct)
    {
        IncrementCorrect();
    }
    else
    {
        IncrementIncorrect();
    }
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

async function QuestionLoop()
{
    // MakeMultipleAnwserQuiz();

    let valid = false;
    console.log(in_settings_type_quiz.checked)
    do{
        switch(Math.round(Math.random()*2))
        {
            case(0):
                if(in_settings_type_quiz.checked)
                {
                    MakeMultipleAnwserQuiz();
                    valid = true;
                }
                break;
            case(1):
                if(in_settings_type_typing.checked)
                {
                    MakeTypingQuiz();
                    valid = true;
                }
                break;
        }
    }while(!valid);

    has_anwsered = false;
    
    await waitUntil(()=>{return has_anwsered});
    QuestionLoop();
}
function MakeMultipleAnwserQuiz()
{
    let made = true;
    do{
        if(Math.round(Math.random()) == 0)
        {
            if(!in_settings_type_toMorse.checked) continue;
            made = false;
            MakeMultipleAnwserQuiz_toMorse();
        }
        else
        {
            if(!in_settings_type_toText.checked) continue;
            made = false;
            MakeMultipleAnwserQuiz_toText();
        }   
    }while(made)
}

function MakeMultipleAnwserQuiz_toMorse()
{
    div_quiz_amwsers.classList.remove("hidden");
    div_typing_anwsers.classList.add("hidden");

    let buttons = new Array();
    let question = GetRandomChar(level);
    p_question.innerHTML = question;

    anwser_correct =  lt_textToMorse.get(question);

    buttons.push(MakeAnwserButton(anwser_correct));

    for(let i = 0; i < quizDifficulty-1;i++)
    {
        buttons.push(MakeAnwserButton(GetRandomMorse(level)));
    }

    div_quiz_amwsers.innerText = "";

    for(let i = 0; i < buttons.length;i++)
    {
        div_quiz_amwsers.appendChild(buttons[i]);
    }
}
function MakeMultipleAnwserQuiz_toText()
{
    div_quiz_amwsers.classList.remove("hidden");
    div_typing_anwsers.classList.add("hidden");

    let buttons = new Array();
    let question = GetRandomMorse(level);
    p_question.innerHTML = question;

    anwser_correct =  lt_morseToText.get(question);

    buttons.push(MakeAnwserButton(anwser_correct));

    for(let i = 0; i < quizDifficulty-1;i++)
    {
        buttons.push(MakeAnwserButton(GetRandomChar(level)));
    }

    div_quiz_amwsers.innerText = "";

    for(let i = 0; i < buttons.length;i++)
    {
        div_quiz_amwsers.appendChild(buttons[i]);
    }
}
function MakeMultipleAnwserQuiz_sound()
{
    
}

function MakeTypingQuiz()
{
    let made = true;
    do{
        if(Math.round(Math.random()) == 0)
        {
            if(!in_settings_type_toMorse.checked) continue;
            made = false;
            MakeTypingQuiz_toMorse();
        }
        else
        {
            if(!in_settings_type_toText.checked) continue;
            made = false;
            MakeTypingQuiz_toText();
        }   
    }while(made)

    
}

function MakeTypingQuiz_toMorse()
{
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("hidden");

    let question = GetRandomChar(level);
    p_question.innerHTML = question;

    anwser_correct = lt_textToMorse.get(question);

    button_quiz_typing_submit.onclick = ()=>SubmitAnwser(input_quiz_typin.value);
}
function MakeTypingQuiz_toText()
{
    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.remove("hidden");

    let question = GetRandomMorse(level);
    p_question.innerHTML = question;

    anwser_correct = lt_morseToText.get(question);

    button_quiz_typing_submit.onclick = ()=>SubmitAnwser(input_quiz_typin.value);
}
function MakeTypingQuiz_sound()
{

}

function MakeAnwserButton(anwser)
{
    let button = document.createElement("button");
    button.innerHTML = anwser;
    button.onclick = ()=> SubmitAnwser(anwser);

    return button;
}

function CanStart()
{
    return (in_settings_type_quiz.checked || in_settings_type_typing.checked) && (in_settings_type_toText.checked||in_settings_type_toMorse.checked);
}

function Start()
{
    if(!CanStart()) return;

    div_settings.classList.add("hidden");
    div_training.classList.remove("hidden");

    div_quiz_amwsers.classList.add("hidden");
    div_typing_anwsers.classList.add("hidden");

    // level = in_settings_level.value; //PROC KSAKRU MALEJ level DĚLÁ PROBLÉMY??!
    // ajo, vlastně se kvuli tomu nemohlo vybrat dost odpovědí, takže to neustale hledalo
    quizDifficulty = in_settings_quiz_dificulty.value;
    level = in_settings_level.value;

    QuestionLoop();
}

