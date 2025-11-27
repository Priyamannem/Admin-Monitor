import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddEmployee.css';

function AddEmployee() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        employeeName: '',
        employeeId: '',
        email: '',
        department: '',
        position: '',
        joinDate: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Employee added successfully! (Static UI - No backend)');
        setFormData({
            employeeName: '',
            employeeId: '',
            email: '',
            department: '',
            position: '',
            joinDate: '',
            phone: ''
        });
    };

    return (
        <div className="page-container">
            <div className="container">
                <div className="page-header fade-in">
                    <button className="back-btn" onClick={() => navigate('/dashboard')}>
                        ← Back to Dashboard
                    </button>
                    <h1 className="page-title">Add New Employee</h1>
                    <p className="page-subtitle">Fill in the details to add a new employee to the system</p>
                </div>

                <div className="form-container scale-in">
                    <form onSubmit={handleSubmit} className="employee-form">
                        <div className="form-grid">
                            <div className="input-group">
                                <label htmlFor="employeeName">Employee Name *</label>
                                <input
                                    type="text"
                                    id="employeeName"
                                    name="employeeName"
                                    value={formData.employeeName}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="employeeId">Employee ID *</label>
                                <input
                                    type="text"
                                    id="employeeId"
                                    name="employeeId"
                                    value={formData.employeeId}
                                    onChange={handleChange}
                                    placeholder="e.g., EMP001"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="employee@cogninode.com"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 1234567890"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="department">Department *</label>
                                <select
                                    id="department"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Department</option>
                                    <option value="Engineering">Engineering</option>
                                    <option value="HR">Human Resources</option>
                                    <option value="Sales">Sales</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Operations">Operations</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label htmlFor="position">Position *</label>
                                <input
                                    type="text"
                                    id="position"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    placeholder="e.g., Software Engineer"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="joinDate">Join Date *</label>
                                <input
                                    type="date"
                                    id="joinDate"
                                    name="joinDate"
                                    value={formData.joinDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Add Employee
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddEmployee;
