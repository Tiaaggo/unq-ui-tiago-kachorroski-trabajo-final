import './styles/ButtonGeneric.css';

const ButtonGeneric = ({ name, onClick = () => {}, className = '', type = 'button', disabled = false }) => {
    return (
        <button
            className={`button ${className}`.trim()}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            {name}
        </button>
    );
};

export default ButtonGeneric;
