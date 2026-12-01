import { useState } from 'react';
import { useNavigate } from 'react-router';
import PageTemplate from '../templates/PageTemplate';
import Leaderboard from '../organisms/Leaderboard';
import { getLeaderboard } from '../../services/LeaderboardService';

const LeaderboardPage = () => {
    const navigate = useNavigate();
    const [entries] = useState(getLeaderboard);

    return (
        <PageTemplate
            title='Palabras Encadenadas'
            content={<Leaderboard entries={entries} onBack={() => navigate('/')} />}
        />
    );
};

export default LeaderboardPage;