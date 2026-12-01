import { useEffect, useRef, useState } from 'react';
import useCountdown from './useCountdown';
import { validateWord } from '../services/WordService';
import { getPoints, normalizeWord } from '../utils/wordRules';
import { notFoundMessage, serviceErrorMessage, validateChain } from '../validations/wordValidations';

// la cantidad de segundos que dura una ronda
const TURN_SECONDS = 15;

// cuando quedan 5 segundos considero que queda poco tiempo y cambia el color del fondo
const LOW_TIME_SECONDS = 5;

const useGame = () => {
    const [chain, setChain] = useState([]);
    const [error, setError] = useState(null);
    const [isValidating, setIsValidating] = useState(false);
    const { timeLeft, start, stop } = useCountdown(TURN_SECONDS);

    
    const timeLeftRef = useRef(timeLeft);
    const roundRef = useRef(0);

    useEffect(() => {
        timeLeftRef.current = timeLeft;
    }, [timeLeft]);

    const score = chain.reduce((total, word) => total + getPoints(word), 0);
    const status = chain.length === 0 ? 'idle' : timeLeft === 0 ? 'finished' : 'playing';
    const isLowTime = timeLeft <= LOW_TIME_SECONDS;

    const submitWord = async (rawWord) => {
        if (status === 'finished' || isValidating) return;

        const word = normalizeWord(rawWord);
        const chainError = validateChain(word, { chain });

        if (chainError) {
            setError(chainError);
            return;
        }

        const round = roundRef.current;
        const isOutdated = () => round !== roundRef.current || timeLeftRef.current === 0;

        setIsValidating(true);
        try {
            const exists = await validateWord(word);

            // Si la partida terminó (o se reinició) mientras el usuario esperaba, la respuesta ya no cuenta
            if (isOutdated()) return;

            if (!exists) {
                setError(notFoundMessage());
                return;
            }

            setChain((previous) => [...previous, word]);
            setError(null);
            start();
        } catch {
            if (!isOutdated()) setError(serviceErrorMessage());
        } finally {
            if (round === roundRef.current) setIsValidating(false);
        }
    };

    const restart = () => {
        roundRef.current += 1;
        stop();
        setChain([]);
        setError(null);
        setIsValidating(false);
    };

    return { chain, score, timeLeft, isLowTime, turnSeconds: TURN_SECONDS, status, error, isValidating, submitWord, restart };
};

export default useGame;