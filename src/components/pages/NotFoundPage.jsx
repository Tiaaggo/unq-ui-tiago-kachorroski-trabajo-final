import { useNavigate } from 'react-router';
import ButtonGeneric from '../atoms/ButtonGeneric';
import PageTemplate from '../templates/PageTemplate';
import './styles/NotFoundPage.css';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <PageTemplate
            title='Palabras Encadenadas'
            content={
                <section className='not-found'>
                    <h2 className='not-found-title'>Página no encontrada</h2>
                    <p className='not-found-message'>La dirección que ingresaste no existe.</p>
                    <ButtonGeneric name='Volver al juego' onClick={() => navigate('/')} />
                </section>
            }
        />
    );
};

export default NotFoundPage;