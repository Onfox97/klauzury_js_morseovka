const div_chart = document.getElementById("div-chart");

const p_correct = document.getElementById("stats-correct");
const p_total = document.getElementById("stats-total");
const p_time = document.getElementById("stats-time");


export function DisplayStats(stats)
{
    ClearDisplay();

    p_correct.innerHTML = stats.count_correct;
    p_total.innerHTML = stats.count;

    let time = GetPrumer(stats);
    p_time.innerHTML = time + "s";

    //vyplní graf
    stats.list.forEach(element => {

        let count_correct = stats.correct[element];
        let count_incorrect = stats.incorrect[element];
        CreateStatLine(
            element,
            count_correct==undefined?0:count_correct,
            count_incorrect==undefined?0:count_incorrect
        );
    });
}
function GetPrumer(stats)
{

    //pruměr času u příkladů
    let time = 0;

    for(let i = 0; i < stats.time.length;i++)
    {
        time += stats.time[i];
    }
    time /= stats.time.length*1000;
    time = Math.round(time*10)/10; //*10 aby zbylo 1 des číslo

    return time;
}
function ClearDisplay()
{
    div_chart.innerHTML = "";
}
function CreateStatLine(name,correct,incorrect)
{
    //vytvorit elementy
    let div_line = document.createElement("div");
    let p_count_correct = document.createElement("p")
    let p_count_incorrect = document.createElement("p");
    let p_name = document.createElement("p");

    let div_innerContainer = document.createElement("div");
    let div_barContainer_correct = document.createElement("div");
    let div_bar_correct = document.createElement("div");
    let div_barContainer_incorrect = document.createElement("div");
    let div_bar_incorrect = document.createElement("div");

    //pridat do html

    div_line.appendChild(p_count_correct);
    div_line.appendChild(div_innerContainer);
    div_line.appendChild(p_count_incorrect);

    div_innerContainer.appendChild(div_barContainer_correct);
    div_innerContainer.appendChild(p_name);
    div_innerContainer.appendChild(div_barContainer_incorrect);

    div_barContainer_correct.appendChild(div_bar_correct);
    div_barContainer_incorrect.appendChild(div_bar_incorrect);


    div_chart.appendChild(div_line);

    //vyplnit
    p_name.innerHTML = name;
    p_count_correct.innerHTML = correct;
    p_count_incorrect.innerHTML = incorrect;

    //classy
    p_count_correct.classList.add("chart-count");
    p_count_incorrect.classList.add("chart-count");

    div_innerContainer.classList.add("chart-innerContainer");

    div_barContainer_correct.classList.add("chart-barContainer");
    div_barContainer_incorrect.classList.add("chart-barContainer");

    div_bar_correct.classList.add("chart-bar-correct");
    div_bar_incorrect.classList.add("chart-bar-incorrect");

    p_name.classList.add("chart-name");

    //nastavit šířku
    let count_total = correct + incorrect;

    let width_correct = (correct/count_total)*100;
    let width_incorrect = (incorrect/count_total)*100;

    div_bar_correct.style.width = width_correct+"%";
    div_bar_incorrect.style.width = width_incorrect+"%";
}