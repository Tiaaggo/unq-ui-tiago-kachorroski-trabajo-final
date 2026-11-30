import ButtonGeneric from '../atoms/ButtonGeneric';
import ScoreBoard from '../molecules/ScoreBoard';
import WordChain from '../molecules/WordChain';
import './styles/GameOver.css';

const GameOver = ({ chain, score, onRestart }) => {
    return (
        <section className='game-over'>
            <div className='game-over-header'>
                <h2 className='game-over-title'>¡Fin de la partida!</h2>
                <p className='game-over-message'>Se acabó el tiempo</p>
            </div>
            <ScoreBoard
                score={score}
                wordsCount={chain.length}
                scoreLabel='Puntaje final'
                wordsLabel='Palabras encadenadas'
            />
            <WordChain words={chain} />
            <ButtonGeneric name='Jugar de nuevo' onClick={onRestart} />
        </section>
    );
};

export default GameOver;
