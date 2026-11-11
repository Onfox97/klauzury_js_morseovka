let sound = new Audio("resources/tone.wav")
sound.loop = true;

export async function PlayMorse(morse, morse_letterSeparator, morse_wordSeparator, T )
{
    const timing = {
        DOT: T,
        DASH: 3 * T,
        GAP_ELEMENT: T,
        GAP_LETTER: 3 * T,
        GAP_WORD: 7 * T
    };
    let words = morse.split(morse_wordSeparator);
    await PlayWords(words, morse_letterSeparator, timing);
}

async function PlayWords(words, morse_letterSeparator, timing)
{
    for (let i = 0; i < words.length; i++)
    {
        let letters = words[i].split(morse_letterSeparator);
        await PlayLetters(letters, timing);

        if (i < words.length - 1)
            await Wait(timing.GAP_WORD);
    }
}

async function PlayLetters(letters, timing)
{
    for (let i = 0; i < letters.length; i++)
    {
        await PlayLetter(letters[i], timing);

        if (i < letters.length - 1)
            await Wait(timing.GAP_LETTER);
    }
}

async function PlayLetter(letter, timing)
{
    for (let i = 0; i < letter.length; i++)
    {
        await PlaySign(letter[i], timing);

        if (i < letter.length - 1)
            await Wait(timing.GAP_ELEMENT);
    }
}

async function PlaySign(sign, timing)
{
    if (sign == ".")
    {
        sound.play();
        await Wait(timing.DOT);
        sound.pause();
    }
    else if (sign == "-")
    {
        sound.play();
        await Wait(timing.DASH);
        sound.pause();
    }
}

function Wait(ms)
{
    return new Promise(resolve => setTimeout(resolve, ms));
}