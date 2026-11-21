export const lt_textToMorse = new Map([
  ["e", "."],
  ["t", "-"],
  ["i", ".."],
  ["a", ".-"],
  ["n", "-."],
  ["m", "--"],
  ["s", "..."],
  ["u", "..-"],
  ["r", ".-."],
  ["w", ".--"],
  ["d", "-.."],
  ["k", "-.-"],
  ["g", "--."],
  ["o", "---"],
  ["h", "...."],
  ["v", "...-"],
  ["f", "..-."],
  ["l", ".-.."],
  ["p", ".--."],
  ["j", ".---"],
  ["b", "-..."],
  ["x", "-..-"],
  ["c", "-.-."],
  ["y", "-.--"],
  ["z", "--.."],
  ["q", "--.-"],
  ["0", "-----"],
  ["1", ".----"],
  ["2", "..---"],
  ["3", "...--"],
  ["4", "....-"],
  ["5", "....."],
  ["6", "-...."],
  ["7", "--..."],
  ["8", "---.."],
  ["9", "----."]
]);

export const lt_morseToText = new Map(
  [...lt_textToMorse].map(([key, value]) => [value, key])
);

export function GetRandomMorse(max)
{
  let morse = [...lt_morseToText.keys()];
  return morse[Math.floor(Math.random() * max)];
}
export function GetRandomChar(max)
{
  let chars = [...lt_textToMorse.keys()];
  return chars[Math.floor(Math.random() * max)];
}