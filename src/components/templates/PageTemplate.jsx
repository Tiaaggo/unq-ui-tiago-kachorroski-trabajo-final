import './styles/PageTemplate.css';

const PageTemplate = ({ title, content, isLowTime = false }) => {
    const modifier = isLowTime ? 'page-background-low-time' : '';
    return (
        <div className={`page-background ${modifier}`.trim()}>
            <main className='page'>
                <h1 className='page-title'>{title}</h1>
                {content}
            </main>
        </div>
    );
};

export default PageTemplate;
