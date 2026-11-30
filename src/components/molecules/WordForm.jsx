import { useRef, useState } from 'react';
import ButtonGeneric from '../atoms/ButtonGeneric';
import './styles/WordForm.css';

const WordForm = ({ onSubmit, error = null, isValidating = false }) => {
    const [word, setWord] = useState('');
    const inputRef = useRef(null);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (isValidating) return;

        onSubmit(word);
        setWord('');
        inputRef.current.focus();
    };

    return (
        <form className='word-form' onSubmit={handleSubmit}>
            <div className='word-form-row'>
                <input
                    ref={inputRef}
                    className='word-form-input'
                    type='text'
                    aria-label='Palabra'
                    placeholder='Escribí una palabra...'
                    value={word}
                    onChange={(event) => setWord(event.target.value)}
                    autoFocus
                    autoComplete='off'
                    autoCapitalize='none'
                    spellCheck={false}
                />
                <ButtonGeneric
                    name={isValidating ? 'Validando...' : 'Enviar'}
                    type='submit'
                    disabled={isValidating}
                />
            </div>
            <div className='word-form-error-slot' role='alert'>
               {error && <p className='word-form-error'>{error}</p>}
            </div>
        </form>
    );
};

export default WordForm;
