export function NotPresentList({ children }) {

    const styling = {
        backgroundColor: '#481919',
        padding: '24px',
        borderRadius: '12px',

    }

    const row = {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '10px'
    }

    const headingStyle = {
        fontSize: '2rem',
        fontWeight: '700',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        textAlign: 'center',
        marginBottom: children ? '16px' : '0',
        color: '#e8d5b0',
    }

    return (
        <div style={styling}>
            <h1 style={headingStyle}>Not present</h1>
            <div style={row}>
                {children}
            </div>
        </div>
    )
}