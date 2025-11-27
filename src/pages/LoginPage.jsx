import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

function LoginPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const validUsers = [
        { username: 'Sanjay', password: 'cogninode' },
        { username: 'Sravan', password: 'cogninode' }
    ];

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const user = validUsers.find(
            u => u.username === username && u.password === password
        );

        if (user) {
            localStorage.setItem('currentUser', username);
            navigate('/dashboard');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="login-page">
            <div className="login-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
            </div>

            <div className="login-container fade-in">
                <div className="login-card">
                    <div className="login-header">
                        <div className="logo-circle">
                            <span className="logo-icon">🔐</span>
                        </div>
                        <h1 className="login-title">Welcome Back</h1>
                        <p className="login-subtitle">Cogninode Employee Monitoring System</p>
                    </div>

                    <form onSubmit={handleLogin} className="login-form">
                        {error && (
                            <div className="error-message scale-in">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-full">
                            Sign In
                            <span className="btn-arrow">→</span>
                        </button>
                    </form>

                    <div className="login-footer">
                        <p className="demo-credentials">
                            <strong>Demo Credentials:</strong><br />
                            Sanjay / cogninode or Sravan / cogninode
                        </p>
                    </div>
                </div>

                <button
                    className="back-button"
                    onClick={() => navigate('/')}
                >
                    ← Back to Home
                </button>
            </div>
        </div>
    );
}

export default LoginPage;
