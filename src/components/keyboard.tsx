export function Key({
    showLetter = true,
    letter,
    className,
}: {
    showLetter?: boolean;
    letter: string;
    className?: string;
}) {
    return (
        <div
            className={`${className} border border-[#53589a] text-xl md:text-3xl rounded-md size-7 md:size-14 leading-none p-2 flex items-center justify-center`}
        >
            {showLetter ? letter : ''}
        </div>
    );
}

export function Keyboard({
    chosenLetters,
    chosenWrongLetters,
    handlSelectKey,
}: {
    chosenLetters: string[];
    chosenWrongLetters: string[];
    handlSelectKey: (key: string) => void;
}) {
    const keyboard = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
    ];

    const getColor = (key: string) => {
        if (chosenLetters.includes(key)) {
            return 'bg-[#53589a]';
        } else if (chosenWrongLetters.includes(key)) {
            return 'bg-[#45455b]';
        }
    };

    return (
        <div className="flex flex-col gap-2 md:gap-3 items-center">
            <div className="flex gap-2 md:gap-3">
                {keyboard[0].map((key) => (
                    <button
                        onClick={() => handlSelectKey(key)}
                        disabled={
                            chosenWrongLetters.includes(key) ||
                            chosenLetters.includes(key)
                        }
                    >
                        <Key letter={key} className={getColor(key)} />
                    </button>
                ))}
            </div>
            <div className="flex gap-2 md:gap-3">
                {keyboard[1].map((key) => (
                    <button
                        onClick={() => handlSelectKey(key)}
                        disabled={
                            chosenWrongLetters.includes(key) ||
                            chosenLetters.includes(key)
                        }
                    >
                        <Key letter={key} className={getColor(key)} />
                    </button>
                ))}
            </div>
            <div className="flex gap-2 md:gap-3">
                {keyboard[2].map((key) => (
                    <button
                        onClick={() => handlSelectKey(key)}
                        disabled={
                            chosenWrongLetters.includes(key) ||
                            chosenLetters.includes(key)
                        }
                    >
                        <Key letter={key} className={getColor(key)} />
                    </button>
                ))}
            </div>
        </div>
    );
}
