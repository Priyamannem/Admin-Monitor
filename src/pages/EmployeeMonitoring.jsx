import { useNavigate } from 'react-router-dom';
import './EmployeeMonitoring.css';

function EmployeeMonitoring() {
    const navigate = useNavigate();

    const employeeData = [
        {
            name: 'Rajesh Kumar',
            loginTime: '09:00 AM',
            logoutTime: '06:00 PM',
            workingDuration: '9h 00m',
            taskCompletion: '95%',
            status: 'active'
        },
        {
            name: 'Priya Sharma',
            loginTime: '08:45 AM',
            logoutTime: '05:45 PM',
            workingDuration: '9h 00m',
            taskCompletion: '88%',
            status: 'active'
        },
        {
            name: 'Amit Patel',
            loginTime: '09:15 AM',
            logoutTime: '06:30 PM',
            workingDuration: '9h 15m',
            taskCompletion: '92%',
            status: 'active'
        },
        {
            name: 'Sneha Reddy',
            loginTime: '08:30 AM',
            logoutTime: '05:30 PM',
            workingDuration: '9h 00m',
            taskCompletion: '97%',
            status: 'active'
        },
        {
            name: 'Vikram Singh',
            loginTime: '09:30 AM',
            logoutTime: '06:45 PM',
            workingDuration: '9h 15m',
            taskCompletion: '85%',
            status: 'active'
        },
        {
            name: 'Ananya Iyer',
            loginTime: '08:50 AM',
            logoutTime: '06:00 PM',
            workingDuration: '9h 10m',
            taskCompletion: '90%',
            status: 'active'
        }
    ];

    const getCompletionColor = (completion) => {
        const value = parseInt(completion);
        if (value >= 90) return '#10b981';
        if (value >= 75) return '#f59e0b';
        return '#ef4444';
    };

    return (
        <div className="page-container">
            <div className="container">
                <div className="page-header fade-in">
                    <button className="back-btn" onClick={() => navigate('/dashboard')}>
                        ← Back to Dashboard
                    </button>
                    <h1 className="page-title">Employee Monitoring</h1>
                    <p className="page-subtitle">Real-time tracking of employee attendance and productivity</p>
                </div>

                <div className="monitoring-stats grid grid-4 mb-4">
                    <div className="stat-card scale-in" style={{ animationDelay: '0s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                            👥
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">{employeeData.length}</h3>
                            <p className="stat-label">Active Employees</p>
                        </div>
                    </div>

                    <div className="stat-card scale-in" style={{ animationDelay: '0.1s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                            ⏱️
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">9h 05m</h3>
                            <p className="stat-label">Avg Working Time</p>
                        </div>
                    </div>

                    <div className="stat-card scale-in" style={{ animationDelay: '0.2s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                            ✅
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">91%</h3>
                            <p className="stat-label">Avg Task Completion</p>
                        </div>
                    </div>

                    <div className="stat-card scale-in" style={{ animationDelay: '0.3s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                            📈
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">100%</h3>
                            <p className="stat-label">Attendance Rate</p>
                        </div>
                    </div>
                </div>

                <div className="table-container fade-in">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee Name</th>
                                <th>Login Time</th>
                                <th>Logout Time</th>
                                <th>Working Duration</th>
                                <th>Task Completion</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employeeData.map((employee, index) => (
                                <tr key={index}>
                                    <td>
                                        <div className="employee-cell">
                                            <span className="employee-avatar">
                                                {employee.name.charAt(0)}
                                            </span>
                                            <span className="employee-name">{employee.name}</span>
                                        </div>
                                    </td>
                                    <td>{employee.loginTime}</td>
                                    <td>{employee.logoutTime}</td>
                                    <td>
                                        <span className="duration-badge">{employee.workingDuration}</span>
                                    </td>
                                    <td>
                                        <div className="completion-cell">
                                            <div className="progress-bar">
                                                <div
                                                    className="progress-fill"
                                                    style={{
                                                        width: employee.taskCompletion,
                                                        background: getCompletionColor(employee.taskCompletion)
                                                    }}
                                                ></div>
                                            </div>
                                            <span
                                                className="completion-text"
                                                style={{ color: getCompletionColor(employee.taskCompletion) }}
                                            >
                                                {employee.taskCompletion}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="status-badge status-active">Active</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default EmployeeMonitoring;
