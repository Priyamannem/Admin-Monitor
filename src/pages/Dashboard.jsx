import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState('');

    useEffect(() => {
        const user = localStorage.getItem('currentUser');
        if (!user) {
            navigate('/login');
        } else {
            setCurrentUser(user);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
    };

    const dashboardCards = [
        {
            title: 'Add Employees',
            description: 'Add new employees to the system',
            icon: '👤',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            path: '/add-employee'
        },
        {
            title: 'Employee Monitoring',
            description: 'View employee attendance and activity',
            icon: '📊',
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            path: '/employee-monitoring'
        },
        {
            title: 'Leave Requests',
            description: 'Manage employee leave requests',
            icon: '📅',
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            path: '/leave-requests'
        }
    ];

    return (
        <div className="dashboard-page">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <div className="header-left">
                            <h1 className="dashboard-logo">
                                <span className="logo-icon">🏢</span>
                                Cogninode
                            </h1>
                        </div>
                        <div className="header-right">
                            <div className="user-info">
                                <span className="user-avatar">{currentUser.charAt(0)}</span>
                                <span className="user-name">{currentUser}</span>
                            </div>
                            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="container">
                    <div className="dashboard-welcome fade-in">
                        <h2 className="welcome-title">Welcome back, {currentUser}! 👋</h2>
                        <p className="welcome-subtitle">
                            Manage your workforce efficiently with our comprehensive dashboard
                        </p>
                    </div>

                    <div className="grid grid-3 mt-5">
                        {dashboardCards.map((card, index) => (
                            <div
                                key={index}
                                className="dashboard-card scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onClick={() => navigate(card.path)}
                            >
                                <div className="card-icon-wrapper" style={{ background: card.gradient }}>
                                    <span className="card-icon">{card.icon}</span>
                                </div>
                                <h3 className="card-title">{card.title}</h3>
                                <p className="card-description">{card.description}</p>
                                <div className="card-arrow">→</div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
