let sound = new Audio("resources/tone.wav")
sound.loop = true;

let playToken = 0;
let _isPlaying;
export function IsPlaying()
{
    return _isPlaying;
}
export function StopMorse()
{
    playToken++;

    sound.pause();
    sound.currentTime = 0;

    _isPlaying = false;
}

export async function PlayMorse(morse, morse_letterSeparator, morse_wordSeparator, T )
{
    StopMorse(); // zastaví případné běžící přehrávání
    const myToken = playToken;

    //časování přehrávání
    const timing = {
        DOT: T,
        DASH: 3 * T,
        GAP_ELEMENT: T,
        GAP_LETTER: 3 * T,
        GAP_WORD: 7 * T
    };

    _isPlaying = true;

    let words = morse.split(morse_wordSeparator);
    await PlayWords(
        words,
        morse_letterSeparator,
        timing,
        myToken
    );
    
    _isPlaying = false;
}

async function PlayWords(words, morse_letterSeparator, timing, token)
{
    for (let i = 0; i < words.length; i++)
    {
        if (token !== playToken) return;

        let letters = words[i].split(morse_letterSeparator);
        await PlayLetters(
            letters, 
            timing, 
            token
        );

        if (i < words.length - 1)
            await Wait(timing.GAP_WORD);
    }
}

async function PlayLetters(letters, timing, token)
{
    for (let i = 0; i < letters.length; i++)
    {
        if (token !== playToken) return;

        await PlayLetter(
            letters[i],
            timing,
            token
        );

        if (i < letters.length - 1)
            await Wait(timing.GAP_LETTER);
    }
}

async function PlayLetter(letter, timing, token)
{
    for (let i = 0; i < letter.length; i++)
    {
        if (token !== playToken) return;

        await PlaySign(
            letter[i],
            timing,
            token
        );

        if (i < letter.length - 1)
            await Wait(timing.GAP_ELEMENT);
    }
}

async function PlaySign(sign, timing, token)
{
    if (token !== playToken) return;

    if (sign == "." || sign == "-")
    {
        sound.play();
        await Wait(sign == "." ? timing.DOT : timing.DASH);

        //zastavení
        if (token !== playToken) return;

        sound.pause();
        sound.currentTime = 0;
    }
}

async function Wait(ms)
{
    return new Promise(
        resolve => setTimeout(resolve, ms)
    );
}