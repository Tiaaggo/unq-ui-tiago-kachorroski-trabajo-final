import './styles/ScoreBoard.css';

const ScoreBoard = ({ score, wordsCount, scoreLabel = 'Puntaje', wordsLabel = 'Palabras' }) => {
    return (
        <div className='score-board'>
            <div className='score-board-item'>
                <p className='score-board-label'>{scoreLabel}</p>
                <p className='score-board-value'>{score}</p>
            </div>
            <div className='score-board-item'>
                <p className='score-board-label'>{wordsLabel}</p>
                <p className='score-board-value'>{wordsCount}</p>
            </div>
        </div>
    );
};

export default ScoreBoard;
