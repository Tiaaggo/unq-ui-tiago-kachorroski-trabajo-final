import useGame from '../../hooks/useGame';
import PageTemplate from '../templates/PageTemplate';
import GameBoard from '../organisms/GameBoard';
import GameOver from '../organisms/GameOver';

const GamePage = () => {
    const { chain, score, timeLeft, turnSeconds, isLowTime, status, error, isValidating, submitWord, restart } = useGame();

    return (
        <PageTemplate
            title='Palabras Encadenadas'
            isLowTime={isLowTime}
            content={
                status === 'finished'
                    ? <GameOver chain={chain} score={score} onRestart={restart} />
                    : <GameBoard
                        chain={chain}
                        score={score}
                        timeLeft={timeLeft}
                        turnSeconds={turnSeconds}
                        isLowTime={isLowTime}
                        error={error}
                        isValidating={isValidating}
                        onSubmitWord={submitWord}
                    />
            }
        />
    );
};

export default GamePage;
