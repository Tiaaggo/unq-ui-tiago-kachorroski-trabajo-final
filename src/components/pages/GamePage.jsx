import useGame from '../../hooks/useGame';
import PageTemplate from '../templates/PageTemplate';
import GameBoard from '../organisms/GameBoard';
import GameOver from '../organisms/GameOver';
import { useNavigate } from 'react-router';
import { addScore } from '../../services/LeaderboardService';

const GamePage = () => {
    const navigate = useNavigate();
    const { chain, score, timeLeft, turnSeconds, isLowTime, status, error, isValidating, submitWord, restart } = useGame();
    const goToLeaderboard = () => navigate('/leaderboard');
    const saveScore = (name) => addScore({ name, score, wordsCount: chain.length });

    return (
        <PageTemplate
            title='Palabras Encadenadas'
            isLowTime={isLowTime}
            content={
                status === 'finished'
                    ? <GameOver
                        chain={chain}
                        score={score}
                        onRestart={restart}
                        onSaveScore={saveScore}
                        onViewLeaderboard={goToLeaderboard}
                    />
                    : <GameBoard
                        chain={chain}
                        score={score}
                        timeLeft={timeLeft}
                        turnSeconds={turnSeconds}
                        isLowTime={isLowTime}
                        error={error}
                        isValidating={isValidating}
                        onSubmitWord={submitWord}
                        onViewLeaderboard={goToLeaderboard}
                    />
            }
        />
    );
};

export default GamePage;
