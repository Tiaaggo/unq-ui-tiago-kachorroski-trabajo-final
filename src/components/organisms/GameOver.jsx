import ButtonGeneric from '../atoms/ButtonGeneric';
import ScoreBoard from '../molecules/ScoreBoard';
import WordChain from '../molecules/WordChain';
import './styles/GameOver.css';
import { useState } from 'react';
import ScoreForm from '../molecules/ScoreForm';

const GameOver = ({ chain, score, onRestart, onSaveScore, onViewLeaderboard }) => {
    
    const [isSaved, setIsSaved] = useState(false);
    
    const handleSaveScore = (name) => {
        onSaveScore(name);
        setIsSaved(true);
    };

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
            {isSaved
                ? <p className='game-over-saved' role='status'>¡Puntaje guardado en el leaderboard!</p>
                : <ScoreForm onSubmit={handleSaveScore} />
            }
            <div className='game-over-actions'>
                <ButtonGeneric name='Jugar de nuevo' onClick={onRestart} />
                <ButtonGeneric name='Ver leaderboard' onClick={onViewLeaderboard} className='button-secondary' />
            </div>
        </section>
    );
};

export default GameOver;
