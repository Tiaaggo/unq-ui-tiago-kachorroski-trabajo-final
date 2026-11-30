import './styles/Timer.css';



const Timer = ({ timeLeft, totalSeconds, isLow = false }) => {
    const percentage = (timeLeft / totalSeconds) * 100;
    const modifier = isLow ? 'timer-low' : '';

    return (
        <div className={`timer ${modifier}`.trim()} role='timer'>
            <div className='timer-header'>
                <p className='timer-label'>Tiempo restante</p>
                <p className='timer-value'>{timeLeft}s</p>
            </div>
            <div className='timer-bar'>
                <div className='timer-bar-fill' style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

export default Timer;
