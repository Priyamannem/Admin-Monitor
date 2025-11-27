import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LeaveRequests.css';

function LeaveRequests() {
    const navigate = useNavigate();

    const [leaveRequests, setLeaveRequests] = useState([
        {
            id: 1,
            employeeName: 'Rajesh Kumar',
            leaveType: 'Sick Leave',
            startDate: '2025-12-01',
            endDate: '2025-12-03',
            days: 3,
            reason: 'Medical treatment required',
            status: 'pending'
        },
        {
            id: 2,
            employeeName: 'Priya Sharma',
            leaveType: 'Casual Leave',
            startDate: '2025-12-05',
            endDate: '2025-12-07',
            days: 3,
            reason: 'Personal work',
            status: 'pending'
        },
        {
            id: 3,
            employeeName: 'Amit Patel',
            leaveType: 'Vacation',
            startDate: '2025-12-10',
            endDate: '2025-12-15',
            days: 6,
            reason: 'Family vacation',
            status: 'pending'
        },
        {
            id: 4,
            employeeName: 'Sneha Reddy',
            leaveType: 'Sick Leave',
            startDate: '2025-12-02',
            endDate: '2025-12-02',
            days: 1,
            reason: 'Fever and cold',
            status: 'pending'
        },
        {
            id: 5,
            employeeName: 'Vikram Singh',
            leaveType: 'Casual Leave',
            startDate: '2025-12-08',
            endDate: '2025-12-09',
            days: 2,
            reason: 'Attending wedding',
            status: 'pending'
        }
    ]);

    const handleAction = (id, action) => {
        setLeaveRequests(prevRequests =>
            prevRequests.map(request =>
                request.id === id ? { ...request, status: action } : request
            )
        );

        const actionText = action === 'approved' ? 'approved' : 'rejected';
        alert(`Leave request ${actionText} successfully! (Static UI - No backend)`);
    };

    const getStatusBadge = (status) => {
        if (status === 'approved') return 'status-approved';
        if (status === 'rejected') return 'status-rejected';
        return 'status-pending';
    };

    const getStatusText = (status) => {
        if (status === 'approved') return 'Approved';
        if (status === 'rejected') return 'Rejected';
        return 'Pending';
    };

    const pendingCount = leaveRequests.filter(r => r.status === 'pending').length;
    const approvedCount = leaveRequests.filter(r => r.status === 'approved').length;
    const rejectedCount = leaveRequests.filter(r => r.status === 'rejected').length;

    return (
        <div className="page-container">
            <div className="container">
                <div className="page-header fade-in">
                    <button className="back-btn" onClick={() => navigate('/dashboard')}>
                        ← Back to Dashboard
                    </button>
                    <h1 className="page-title">Leave Requests</h1>
                    <p className="page-subtitle">Manage and approve employee leave requests</p>
                </div>

                <div className="leave-stats grid grid-3 mb-4">
                    <div className="stat-card scale-in" style={{ animationDelay: '0s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
                            ⏳
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">{pendingCount}</h3>
                            <p className="stat-label">Pending Requests</p>
                        </div>
                    </div>

                    <div className="stat-card scale-in" style={{ animationDelay: '0.1s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                            ✅
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">{approvedCount}</h3>
                            <p className="stat-label">Approved</p>
                        </div>
                    </div>

                    <div className="stat-card scale-in" style={{ animationDelay: '0.2s' }}>
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}>
                            ❌
                        </div>
                        <div className="stat-info">
                            <h3 className="stat-value">{rejectedCount}</h3>
                            <p className="stat-label">Rejected</p>
                        </div>
                    </div>
                </div>

                <div className="leave-requests-container">
                    {leaveRequests.map((request, index) => (
                        <div
                            key={request.id}
                            className="leave-request-card fade-in"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="request-header">
                                <div className="employee-info">
                                    <span className="employee-avatar">
                                        {request.employeeName.charAt(0)}
                                    </span>
                                    <div>
                                        <h3 className="request-employee-name">{request.employeeName}</h3>
                                        <span className="leave-type-badge">{request.leaveType}</span>
                                    </div>
                                </div>
                                <span className={`status-badge ${getStatusBadge(request.status)}`}>
                                    {getStatusText(request.status)}
                                </span>
                            </div>

                            <div className="request-details">
                                <div className="detail-item">
                                    <span className="detail-icon">📅</span>
                                    <div>
                                        <p className="detail-label">Duration</p>
                                        <p className="detail-value">
                                            {request.startDate} to {request.endDate} ({request.days} days)
                                        </p>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-icon">📝</span>
                                    <div>
                                        <p className="detail-label">Reason</p>
                                        <p className="detail-value">{request.reason}</p>
                                    </div>
                                </div>
                            </div>

                            {request.status === 'pending' && (
                                <div className="request-actions">
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => handleAction(request.id, 'approved')}
                                    >
                                        ✓ Approve
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleAction(request.id, 'rejected')}
                                    >
                                        ✗ Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LeaveRequests;
