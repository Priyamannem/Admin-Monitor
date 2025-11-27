import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Add Employees',
            description: 'Easily add and manage employee information with our intuitive interface',
            icon: '👥',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        },
        {
            title: 'Employee Monitoring',
            description: 'Track employee attendance, login times, and productivity metrics in real-time',
            icon: '📊',
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        },
        {
            title: 'Leave Requests',
            description: 'Streamline leave management with easy approval and rejection workflows',
            icon: '📅',
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        }
    ];

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="gradient-orb orb-1"></div>
                    <div className="gradient-orb orb-2"></div>
                    <div className="gradient-orb orb-3"></div>
                </div>

                <div className="container hero-content">
                    <div className="hero-text fade-in">
                        <h1 className="hero-title">
                            Welcome to <span className="gradient-text">Cogninode Technologies</span>
                        </h1>
                        <p className="hero-subtitle">
                            Smart Employee Monitoring & Management System
                        </p>
                        <p className="hero-description">
                            Empower your workforce with cutting-edge monitoring tools, streamlined attendance tracking,
                            and intelligent analytics for optimal productivity.
                        </p>
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => navigate('/login')}
                        >
                            Get Started
                            <span className="btn-arrow">→</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header text-center mb-5">
                        <h2 className="section-title fade-in">Powerful Features</h2>
                        <p className="section-subtitle fade-in">
                            Everything you need to manage your workforce efficiently
                        </p>
                    </div>

                    <div className="grid grid-3">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div
                                    className="feature-icon"
                                    style={{ background: feature.gradient }}
                                >
                                    <span>{feature.icon}</span>
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p className="footer-text">
                        © 2025 Cogninode Technologies. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
