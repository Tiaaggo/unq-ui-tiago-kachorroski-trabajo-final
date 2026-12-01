import { useState } from 'react';
import ButtonGeneric from '../atoms/ButtonGeneric';
import { MAX_NAME_LENGTH } from '../../utils/leaderboardRules';
import './styles/ScoreForm.css';

const ScoreForm = ({ onSubmit }) => {
    const [name, setName] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();

        const cleanName = name.trim();

        if (!cleanName) {
            setError('Ingresá tu nombre!!');
            return;
        }

        onSubmit(cleanName);
    };

    return (
        <form className='score-form' onSubmit={handleSubmit}>
            <label className='score-form-label' htmlFor='score-form-name'>
                Guardá tu puntaje en el leaderboard
            </label>
            <div className='score-form-row'>
                <input
                    id='score-form-name'
                    className='score-form-input'
                    type='text'
                    placeholder='Tu nombre...'
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={MAX_NAME_LENGTH}
                    autoFocus
                    autoComplete='off'
                />
                <ButtonGeneric name='Guardar' type='submit' />
            </div>
            <div className='score-form-error-slot' role='alert'>
                {error && <p className='score-form-error'>{error}</p>}
            </div>
        </form>
    );
};

export default ScoreForm;