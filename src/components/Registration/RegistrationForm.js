import React, { useState, useEffect } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { FaPlus, FaTrash, FaUserGraduate, FaBook, FaCalendarAlt, FaClipboardList, FaUsers, FaGraduationCap, FaCheckCircle } from 'react-icons/fa';
import { courseAPI, studentAPI, registrationAPI } from '../../api/api';
import LoadingSpinner from '../utils/LoadingSpinner';
import './RegistrationForm.css';

const RegistrationForm = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [newRegistration, setNewRegistration] = useState({
    studentId: '',
    courseId: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [studentsResponse, coursesResponse, registrationsResponse] = 
        await Promise.all([
          studentAPI.getAll(),
          courseAPI.getAll(),
          registrationAPI.getAll()
        ]);

      // Ensure we have arrays, even if API returns unexpected data
      const studentsData = Array.isArray(studentsResponse.data) ? studentsResponse.data : [];
      const coursesData = Array.isArray(coursesResponse.data) ? coursesResponse.data : [];
      const registrationsData = Array.isArray(registrationsResponse.data) ? registrationsResponse.data : [];

      setStudents(studentsData);
      setCourses(coursesData);
      setRegistrations(registrationsData);
      
      console.log('Students loaded:', studentsData);
      console.log('Courses loaded:', coursesData);
      console.log('Registrations loaded:', registrationsData);
      
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch data. Please check if the backend server is running on http://localhost:8080');
      
      // Set empty arrays as fallback
      setStudents([]);
      setCourses([]);
      setRegistrations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRegistration(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newRegistration.studentId || !newRegistration.courseId) {
      setError('Please select both student and course.');
      return;
    }

    try {
      setError(null);
      
      const registrationData = {
        student: { id: parseInt(newRegistration.studentId) },
        course: { id: parseInt(newRegistration.courseId) }
      };

      await registrationAPI.create(registrationData);
      setSuccess(true);
      setNewRegistration({ studentId: '', courseId: '' });
      fetchData(); // Refresh the data
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error creating registration:', err);
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          'Failed to create registration. Please try again.';
      setError(errorMessage);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this registration?')) {
      try {
        await registrationAPI.delete(id);
        setRegistrations(registrations.filter(reg => reg.id !== id));
        setError(null);
      } catch (err) {
        console.error('Error deleting registration:', err);
        setError('Failed to delete registration. Please try again.');
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading registration data..." />;

  return (
    <div className="registration-form-container">
      {/* Header Section */}
      <div className="registration-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-icon">
              <FaClipboardList />
            </div>
            <div>
              <h1 className="header-title">Registration Management</h1>
              <p className="header-subtitle">Manage student course registrations and enrollments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="alerts-section">
        {error && (
          <div className="alert alert-danger">
            <div className="alert-content">
              <span className="alert-icon">⚠️</span>
              <span className="alert-message">{error}</span>
            </div>
          </div>
        )}
        {success && (
          <div className="alert alert-success">
            <div className="alert-content">
              <span className="alert-icon">✅</span>
              <span className="alert-message">Registration created successfully!</span>
            </div>
          </div>
        )}
      </div>

      {/* Statistics Card - Full Width */}
      <div className="stats-section">
        <div className="stats-card-full">
          <div className="stats-header">
            <h4>Quick Stats</h4>
          </div>
          <div className="stats-content-horizontal">
            <div className="stat-item">
              <div className="stat-icon students">
                <FaUsers />
              </div>
              <div className="stat-info">
                <span className="stat-number">{students ? students.length : 0}</span>
                <span className="stat-label">Students</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon courses">
                <FaGraduationCap />
              </div>
              <div className="stat-info">
                <span className="stat-number">{courses ? courses.length : 0}</span>
                <span className="stat-label">Courses</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon registrations">
                <FaClipboardList />
              </div>
              <div className="stat-info">
                <span className="stat-number">{registrations ? registrations.length : 0}</span>
                <span className="stat-label">Registrations</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Row>
          {/* New Registration Form */}
          <Col md={4}>
            <div className="form-card">
              <div className="form-card-header">
                <div className="form-card-icon">
                  <FaPlus />
                </div>
                <h3>New Registration</h3>
              </div>
              
              <Form onSubmit={handleSubmit} className="registration-form">
                <div className="form-group">
                  <label className="form-label">
                    <FaUserGraduate className="label-icon" />
                    Select Student *
                  </label>
                  <select
                    name="studentId"
                    value={newRegistration.studentId}
                    onChange={handleInputChange}
                    required
                    className="form-select"
                  >
                    <option value="">Choose a student...</option>
                    {students && students.length > 0 ? (
                      students.map(student => (
                        <option key={student.id} value={student.id}>
                          {student.studentId} - {student.firstName} {student.lastName}
                        </option>
                      ))
                    ) : (
                      <option disabled>No students available</option>
                    )}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FaBook className="label-icon" />
                    Select Course *
                  </label>
                  <select
                    name="courseId"
                    value={newRegistration.courseId}
                    onChange={handleInputChange}
                    required
                    className="form-select"
                  >
                    <option value="">Choose a course...</option>
                    {courses && courses.length > 0 ? (
                      courses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.code} - {course.title}
                        </option>
                      ))
                    ) : (
                      <option disabled>No courses available</option>
                    )}
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={!students.length || !courses.length}
                >
                  <FaPlus className="me-2" />
                  Create Registration
                </button>
              </Form>
            </div>
          </Col>

          {/* Current Registrations */}
          <Col md={8}>
            <div className="registrations-card">
              <div className="registrations-header">
                <h3>Current Registrations</h3>
                <div className="registrations-count">
                  <span className="count-number">{registrations ? registrations.length : 0}</span>
                  <span className="count-label">Total</span>
                </div>
              </div>
              
              <div className="registrations-content">
                {!registrations || registrations.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <FaClipboardList />
                    </div>
                    <h4>No Registrations Found</h4>
                    <p>Start by creating your first registration above.</p>
                  </div>
                ) : (
                  <div className="registrations-grid">
                    {registrations.map((registration) => (
                      <div key={registration.id} className="registration-item">
                        <div className="registration-header-item">
                          <div className="registration-id">
                            <FaClipboardList />
                            <span>#{registration.id}</span>
                          </div>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(registration.id)}
                            title="Delete Registration"
                          >
                            <FaTrash />
                          </button>
                        </div>
                        
                        <div className="registration-details">
                          <div className="detail-row">
                            <div className="detail-label">
                              <FaUserGraduate />
                              <span>Student</span>
                            </div>
                            <div className="detail-value">
                              <strong>{registration.student?.firstName} {registration.student?.lastName}</strong>
                              <small>{registration.student?.studentId}</small>
                            </div>
                          </div>
                          
                          <div className="detail-row">
                            <div className="detail-label">
                              <FaBook />
                              <span>Course</span>
                            </div>
                            <div className="detail-value">
                              <strong>{registration.course?.code} - {registration.course?.title}</strong>
                            </div>
                          </div>
                          
                          <div className="detail-row">
                            <div className="detail-label">
                              <FaCalendarAlt />
                              <span>Date</span>
                            </div>
                            <div className="detail-value">
                              {registration.registrationDate ? 
                                new Date(registration.registrationDate).toLocaleDateString() : 
                                'N/A'
                              }
                            </div>
                          </div>
                          
                          <div className="detail-row">
                            <div className="detail-label">
                              <FaCheckCircle />
                              <span>Status</span>
                            </div>
                            <div className="detail-value">
                              <span className={`status-badge ${
                                registration.status === 'ACTIVE' ? 'status-active' :
                                registration.status === 'COMPLETED' ? 'status-completed' :
                                'status-pending'
                              }`}>
                                {registration.status || 'ACTIVE'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* Footer Section */}
      <div className="footer-section">
        <div className="footer-content">
          <div className="footer-info">
            <span className="footer-text">
              Managing course registrations for {students ? students.length : 0} students
            </span>
            <span className="footer-separator">•</span>
            <span className="footer-text">
              {courses ? courses.length : 0} courses available for enrollment
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;