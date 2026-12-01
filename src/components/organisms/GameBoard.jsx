import Timer from '../molecules/Timer';
import ScoreBoard from '../molecules/ScoreBoard';
import WordForm from '../molecules/WordForm';
import WordChain from '../molecules/WordChain';
import { getLastLetter } from '../../utils/wordRules';
import './styles/GameBoard.css';
import ButtonGeneric from '../atoms/ButtonGeneric';

const GameBoard = ({ chain, score, timeLeft, turnSeconds, isLowTime, error, isValidating, onSubmitWord, onViewLeaderboard }) => {
    const isFirstWord = chain.length === 0;
    const requiredLetter = isFirstWord ? '' : getLastLetter(chain.at(-1)).toUpperCase();

    return (
        <section className='game-board'>
            <Timer timeLeft={timeLeft} isLow={isLowTime} />
            <ScoreBoard score={score} wordsCount={chain.length} />
            <p className='game-board-hint'>
                {isFirstWord
                    ? `Escribí la primera palabra para empezar. Tenés ${turnSeconds} segundos por turno.`
                    : <>Tu palabra tiene que empezar con <strong className='game-board-letter'>{requiredLetter}</strong></>
                }
            </p>
            <WordForm onSubmit={onSubmitWord} error={error} isValidating={isValidating} />
            <WordChain words={chain} />
            {isFirstWord && (
                <ButtonGeneric name='Ver leaderboard' onClick={onViewLeaderboard} className='button-secondary' />
            )}
        </section>
    );
};

export default GameBoard;
