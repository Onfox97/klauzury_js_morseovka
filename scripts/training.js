import { GetRandomChar, GetRandomMorse, lt_morseToText } from "./lookupTable.js";

const p_question = document.getElementById("p-question");
const p_correctAnwsers = document.getElementById("p-correctAnwsers");
const p_incorrectAnwsers = document.getElementById("p-incorrectAnwsers");


const in_settings_level = document.getElementById("settings-level");
in_settings_level.max = Object.keys(lt_morseToText).length; 
const in_settings_quiz_dificulty = document.getElementById("settings-quiz-difficulty");
in_settings_quiz_dificulty.max = Object.keys(lt_morseToText).length; 

const div_settings = document.getElementById("div-settings");
const div_training = document.getElementById("div-training");

const button_start = document.getElementById("button-start");
button_start.onclick = ()=>Start();

let quizDifficulty = 3;
let level = Object.keys(lt_morseToText).length;


let anwsers_correct = 0;
let anwsers_incorrect = 0;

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
class Excersize{
    async Start(){}
}

class Quiz extends Excersize
{
    div_quiz_anwsers = document.getElementById("div-quiz-anwsers");
    anwsered = false;
    
    async Start()
    {

        this.ClearAnwsers();
        this.MakeMultipleChoiceQuestion(level,quizDifficulty);
        await waitUntil(()=>this.anwsered);
        this.anwsered = false;        
    }
    ClearAnwsers()
    {
        this.div_quiz_anwsers.innerText = "";
    }
    MakeMultipleChoiceQuestion(level,maxChoices)
    {
        let question = GetRandomMorse(level);
        p_question.innerHTML = question;

        let buttons = new Array();
        let anwsers = new Array();

        let newButton_correct = document.createElement("button");
        
        newButton_correct.onclick = ()=> this.SubmitTrue();
        buttons.push(newButton_correct);

        let anwser = lt_morseToText[question];
        newButton_correct.innerHTML = anwser;
        anwsers.push(anwser);


        for(let i = 0; i < maxChoices-1;i++)
        {
            let newButton_incorrect = document.createElement("button");

            let newAnwser;
            do{
                newAnwser = GetRandomChar(level);
            }while(anwsers.includes(newAnwser))
            newButton_incorrect.innerHTML = newAnwser;
            anwsers.push(newAnwser);

            newButton_incorrect.onclick = ()=> this.SubmitFalse();

            buttons.push(newButton_incorrect);
        }

        buttons.sort(()=>Math.random()-0.5);

        buttons.forEach((button)=>{
            this.div_quiz_anwsers.appendChild(button);
        })
    }
    SubmitFalse()
    {
        IncrementIncorrect();
        this.anwsered = true;
    }
    SubmitTrue()
    {
        IncrementCorrect();
        this.anwsered = true;
    }
}

async function QuestionLoop() {
    let quiz = new Quiz();
    do{
        await quiz.Start();
    }while(true);
}

function Start()
{
    div_settings.classList.add("hidden");
    div_training.classList.remove("hidden");

    // level = in_settings_level.value; //PROC KSAKRU MALEJ level DĚLÁ PROBLÉMY??!
    quizDifficulty = in_settings_quiz_dificulty.value;

    QuestionLoop();
}

