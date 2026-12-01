import ButtonGeneric from '../atoms/ButtonGeneric';
import { MAX_ENTRIES } from '../../utils/leaderboardRules';
import './styles/Leaderboard.css';

const Leaderboard = ({ entries = [], onBack }) => {
    return (
        <section className='leaderboard'>
            <div className='leaderboard-header'>
                <h2 className='leaderboard-title'>Mejores puntajes</h2>
                <p className='leaderboard-subtitle'>Top {MAX_ENTRIES}</p>
            </div>

            {entries.length === 0
                ? <p className='leaderboard-empty'>Todavía no hay puntajes guardados. ¡Sé el primero!</p>
                : <table className='leaderboard-table'>
                    <thead>
                        <tr>
                            <th scope='col'>#</th>
                            <th scope='col'>Jugador</th>
                            <th scope='col'>Puntaje</th>
                            <th scope='col'>Palabras</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map((entry, index) => (
                            <tr key={`${index}-${entry.name}`}>
                                <td className='leaderboard-position'>{index + 1}</td>
                                <td className='leaderboard-name'>{entry.name}</td>
                                <td className='leaderboard-number'>{entry.score}</td>
                                <td className='leaderboard-number'>{entry.wordsCount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            }

            <ButtonGeneric name='Volver al juego' onClick={onBack} />
        </section>
    );
};

export default Leaderboard;