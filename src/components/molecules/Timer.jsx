import './styles/Timer.css';

const Timer = ({ timeLeft, isLow = false }) => {
    const modifier = isLow ? 'timer-low' : '';

    return (
        <div className={`timer ${modifier}`.trim()} role='timer'>
            <div className='timer-header'>
                <p className='timer-label'>Tiempo restante</p>
                <p className='timer-value'>{timeLeft}s</p>
            </div>
            <div className='timer-bar' aria-hidden='true' />
        </div>
    );
};

export default Timer;