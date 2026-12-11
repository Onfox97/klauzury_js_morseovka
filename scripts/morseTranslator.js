import { lt_morseToText, lt_textToMorse } from "./lookupTable.js";


export function TextToMorse(textToTranslate,morse_letterSeparator,morse_wordSeparator){

    textToTranslate = textToTranslate.toLowerCase();
    //rozdělení slov
    let words = textToTranslate.split(" ");

    //odfiltrování prázdných slov
    words = words.filter(function(word){return word != ""}); 
    
    let translatedText = "";
    
    for(let i = 0; i < words.length ; i++){
        
        translatedText += TextWordsToMorse(words[i],morse_letterSeparator);
        translatedText += i != words.length-1 ? morse_wordSeparator:"";
    }
    
    return translatedText;
}

function TextWordsToMorse(word,morse_letterSeparator){
    let letters = word.split("");
    
    let translatedText = "";
    
    for(let i = 0 ; i < letters.length ; i++){
        let translatedLetter = lt_textToMorse.get(letters[i]);
        if(translatedLetter === undefined)continue;
        translatedText += lt_textToMorse.get(letters[i]);
        translatedText += i != letters.length-1 ? morse_letterSeparator:"";

    }
    return translatedText;
}

export function MorseToText(morseToTranslate,morse_letterSeparator,morse_wordSeparator){

    let words = morseToTranslate.split(morse_wordSeparator);

    let translatedText = "";

    for(let i = 0; i < words.length ; i++){
        translatedText += MorseWordsToText(words[i],morse_letterSeparator);
        translatedText += i != words.length-1 ? " ":"";
    }
    
    return translatedText;
}
function MorseWordsToText(word,morse_letterSeparator){
    let letter = word.split(morse_letterSeparator);
    
    let translatedText = "";
    
    for(let i = 0 ; i < letter.length ; i++){
        let translatedLatter = lt_morseToText.get(letter[i]); 
        translatedText += translatedLatter != undefined? translatedLatter:"";
    }
    return translatedText;
}