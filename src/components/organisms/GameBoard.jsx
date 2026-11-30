import Timer from '../molecules/Timer';
import ScoreBoard from '../molecules/ScoreBoard';
import WordForm from '../molecules/WordForm';
import WordChain from '../molecules/WordChain';
import { getLastLetter } from '../../utils/wordRules';
import './styles/GameBoard.css';

const GameBoard = ({ chain, score, timeLeft, turnSeconds, isLowTime, error, isValidating, onSubmitWord }) => {
    const isFirstWord = chain.length === 0;
    const requiredLetter = isFirstWord ? '' : getLastLetter(chain.at(-1)).toUpperCase();

    return (
        <section className='game-board'>
            <Timer timeLeft={timeLeft} totalSeconds={turnSeconds} isLow={isLowTime} />
            <ScoreBoard score={score} wordsCount={chain.length} />
            <p className='game-board-hint'>
                {isFirstWord
                    ? `Escribí la primera palabra para empezar. Tenés ${turnSeconds} segundos por turno.`
                    : <>Tu palabra tiene que empezar con <strong className='game-board-letter'>{requiredLetter}</strong></>
                }
            </p>
            <WordForm onSubmit={onSubmitWord} error={error} isValidating={isValidating} />
            <WordChain words={chain} />
        </section>
    );
};

export default GameBoard;
