import { useCallback, useEffect, useState } from 'react';
import { Heart, Lightbulb } from 'lucide-react';
import { AlertDialogDemo } from './components/tip-dialog';
import { Key, Keyboard } from './components/keyboard';

export default function App() {
    const [remainingLives, setRemainingLives] = useState(4);
    const [chosenLetters, setChosenLetters] = useState<string[]>([]);
    const [chosenWrongLetters, setChosenWrongLetters] = useState<string[]>([]);
    const [iniciateGame, setIniciateGame] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [word, setWord] = useState('radioactivo'.toUpperCase());
    const [wordDescription, setWordDescription] = useState('');

    const lives = 4;

    const fetchData = async () => {
        const response = await fetch(
            'https://api.dicionario-aberto.net/random'
        );
        if (!response.ok) {
            throw new Error(`HTTP error: Status ${response.status}`);
        }
        const result = await response.json();
        setWord(result.word.toUpperCase());

        return result.word;
    };

    const fetchDataDescription = async (data: string) => {
        const response = await fetch(
            `https://api.dicionario-aberto.net/word/${data}/1`
        );
        if (!response.ok) {
            throw new Error(`HTTP error: Status ${response.status}`);
        }
        const result = await response.json();
        setWordDescription(getDefinition(result[0].xml));
    };

    const handleGuess = useCallback(
        (key: string) => {
            const upperKey = key.toUpperCase();

            // Evita processar se o jogo acabou ou se a letra já foi escolhida
            if (
                gameOver ||
                !iniciateGame ||
                chosenLetters.includes(upperKey) ||
                chosenWrongLetters.includes(upperKey)
            ) {
                return;
            }

            if (word.includes(upperKey)) {
                setChosenLetters((prev) => [...prev, upperKey]);
            } else {
                setChosenWrongLetters((prev) => [...prev, upperKey]);
                setRemainingLives((prev) => {
                    if (prev <= 1) {
                        setGameOver(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }
        },
        [gameOver, iniciateGame, word, chosenLetters, chosenWrongLetters]
    );

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (/^[a-zA-Z]$/.test(event.key)) {
                handleGuess(event.key);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleGuess]);

    const isWinner = word
        .split('')
        .every((letter) => chosenLetters.includes(letter));

    async function resetGame() {
        try {
            const data = await fetchData();
            await fetchDataDescription(data);
        } catch (error) {
            console.log('err');
        } finally {
            setRemainingLives(4);
            setChosenLetters([]);
            setChosenWrongLetters([]);
            setGameOver(false);
            setIniciateGame(true);
        }
    }

    function getDefinition(xml: string) {
        const match = xml.match(/<def>([\s\S]*?)<\/def>/);

        const definition = match ? match[1].trim() : 'Definição não encontrada';

        return definition;
    }

    return (
        <>
            {gameOver || isWinner ? (
                <div className="flex flex-col items-center h-screen justify-center gap-14">
                    <h1 className="rampart-one-regular text-7xl text-[#53589a] ">
                        {isWinner ? 'Você Ganhou!' : 'Game Over'}
                    </h1>

                    <button
                        onClick={resetGame}
                        className="font-medium text-xl button_action hover:bg-amber-700"
                    >
                        Jogar Novamente
                    </button>
                </div>
            ) : iniciateGame ? (
                <div className="flex flex-col gap-32 items-center h-screen justify-center">
                    <button className="bg-white/20 rounded-full size-10 flex items-center justify-center absolute top-5 left-5">
                        <AlertDialogDemo definition={wordDescription} />
                    </button>
                    <div className="flex gap-4">
                        {Array.from({ length: lives }).map((_, i) => (
                            <Heart
                                key={i}
                                className={`size-8 ${
                                    i < remainingLives
                                        ? 'fill-red-500 text-red-500'
                                        : 'text-slate-600'
                                }`}
                            />
                        ))}
                    </div>

                    <div className="flex gap-2">
                        {word
                            .toUpperCase()
                            .split('')
                            .map((item) => (
                                <Key
                                    letter={item}
                                    showLetter={chosenLetters.includes(item)}
                                    className="md:size-16"
                                />
                            ))}
                    </div>
                    <div>
                        <Keyboard
                            chosenLetters={chosenLetters}
                            chosenWrongLetters={chosenWrongLetters}
                            handlSelectKey={handleGuess}
                        />
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center h-screen justify-center gap-14">
                    <h1 className="rampart-one-regular text-7xl text-[#53589a]">
                        Forca
                    </h1>

                    <button
                        onClick={resetGame}
                        className="font-medium text-xl button_action"
                    >
                        Começar jogo
                    </button>
                </div>
            )}
        </>
    );
}
