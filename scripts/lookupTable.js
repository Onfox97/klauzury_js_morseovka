export const lt_textToMorse = {
    "a": ".-",
    "b": "-...",
    "c": "-.-.",
    "d": "-..",
    "e": ".",
    "f": "..-.",
    "g": "--.",
    "h": "....",
    "i": "..",
    "j": ".---",
    "k": "-.-",
    "l": ".-..",
    "m": "--",
    "n": "-.",
    "o": "---",
    "p": ".--.",
    "q": "--.-",
    "r": ".-.",
    "s": "...",
    "t": "-",
    "u": "..-",
    "v": "...-",
    "w": ".--",
    "x": "-..-",
    "y": "-.--",
    "z": "--..",
    "0": "-----",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----."
}

export const lt_morseToText = Object.fromEntries(
  Object.entries(lt_textToMorse).map(([key, value]) => [value, key])
);

export function GetRandomMorse(max)
{
  let morse = Object.keys(lt_morseToText);
  return morse[Math.floor(Math.random()*max)];
}
export function GetRandomChar(max)
{
  let chars = Object.keys(lt_textToMorse);
  return chars[Math.floor(Math.random()*max)];
}