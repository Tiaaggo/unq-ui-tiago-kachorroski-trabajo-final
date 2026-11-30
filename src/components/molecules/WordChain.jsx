import { useEffect, useRef } from 'react';
import './styles/WordChain.css';

const WordChain = ({ words = [] }) => {
    const lastWordRef = useRef(null);

    // Cuando la cadena crece, la lista se desplaza para dejar a la vista la última palabra
    useEffect(() => {
        lastWordRef.current?.scrollIntoView({ block: 'nearest' });
    }, [words.length]);

    return (
        <div className='word-chain'>
            <h2 className='word-chain-title'>Cadena de palabras</h2>
            {words.length === 0
                ? <p className='word-chain-empty'>Todavía no hay palabras en la cadena.</p>
                : <ol className='word-chain-list'>
                    {words.map((word, index) => {
                        const isLast = index === words.length - 1;

                        return (
                            <li
                                key={word}
                                ref={isLast ? lastWordRef : null}
                                className='word-chain-item'
                            >
                                <span className={`word-chain-word ${isLast ? 'word-chain-word-last' : ''}`.trim()}>
                                    {word}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            }
        </div>
    );
};

export default WordChain;
