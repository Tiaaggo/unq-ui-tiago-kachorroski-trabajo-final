import { BrowserRouter, Route, Routes } from 'react-router';
import GamePage from './components/pages/GamePage';
import NotFoundPage from './components/pages/NotFoundPage';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<GamePage />} />

                {/* si usan cualquier otra URL lo redirige a un not found*/}
                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;