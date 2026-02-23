import React from 'react';

const Dashboard = () => {
    return (
        <div>
            <h1 style={{ marginBottom: '24px' }}>Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3>Top Projects</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>No active projects.</p>
                </div>
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3>Pending Tasks</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>You are all caught up!</p>
                </div>
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3>Statistics</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>0</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Completed Tasks</div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
