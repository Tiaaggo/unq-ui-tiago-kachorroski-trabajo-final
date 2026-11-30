import { useEffect, useState } from 'react';

// Cada cuánto se recalcula el tiempo restante (en milisegundos)
const TICK_MS = 200;

const useCountdown = (seconds) => {
    const [timeLeft, setTimeLeft] = useState(seconds);
    // Momento exacto (en ms) en que se termina el tiempo. null = temporizador detenido
    const [deadline, setDeadline] = useState(null);

    useEffect(() => {
        if (deadline === null) return;

        const interval = setInterval(() => {
            const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
            setTimeLeft(remaining);

            if (remaining === 0) {
                setDeadline(null);
            }
        }, TICK_MS);

        return () => clearInterval(interval);
    }, [deadline]);

    // Arranca o reinicia la cuenta desde el valor completo
    const start = () => {
        setTimeLeft(seconds);
        setDeadline(Date.now() + seconds * 1000);
    };

    // Detiene la cuenta y deja el valor inicial (para una partida nueva)
    const stop = () => {
        setTimeLeft(seconds);
        setDeadline(null);
    };

    return { timeLeft, start, stop };
};

export default useCountdown;