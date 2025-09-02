import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { FaSave, FaArrowLeft, FaUserGraduate, FaIdCard, FaUser, FaEnvelope, FaPhone, FaGraduationCap, FaCalendarAlt, FaEdit, FaPlus } from 'react-icons/fa';
import { studentAPI } from '../../api/api';
import './StudentForm.css';

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [student, setStudent] = useState({
    studentId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    major: '',
    enrollmentYear: new Date().getFullYear()
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const majors = [
    'Computer Science',
    'Information Technology',
    'Software Engineering',
    'Data Science',
    'Cybersecurity',
    'Mathematics',
    'Engineering'
  ];

  useEffect(() => {
    if (isEditMode) {
      fetchStudent();
    }
  }, [id, isEditMode]);

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getById(id);
      setStudent(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch student details.');
      console.error('Error fetching student:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const studentData = {
        ...student,
        enrollmentYear: parseInt(student.enrollmentYear)
      };

      if (isEditMode) {
        await studentAPI.update(id, studentData);
        setSuccess(true);
        setTimeout(() => navigate('/students'), 2000);
      } else {
        await studentAPI.create(studentData);
        setSuccess(true);
        setTimeout(() => navigate('/students'), 2000);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 
        `Failed to ${isEditMode ? 'update' : 'create'} student. Please try again.`
      );
      console.error('Error saving student:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-form-container">
      {/* Header Section */}
      <div className="form-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-icon">
              {isEditMode ? <FaEdit /> : <FaPlus />}
            </div>
            <div>
              <h1 className="header-title">
                {isEditMode ? 'Edit Student' : 'Add New Student'}
              </h1>
              <p className="header-subtitle">
                {isEditMode ? 'Update student information and details' : 'Create a new student record for your university'}
              </p>
            </div>
          </div>
          <button 
            className="back-btn"
            onClick={() => navigate('/students')}
          >
            <FaArrowLeft className="me-2" />
            Back to Students
          </button>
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
              <span className="alert-message">
                Student {isEditMode ? 'updated' : 'created'} successfully! Redirecting...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Form Section */}
      <div className="form-section">
        <div className="form-card">
          <div className="form-card-header">
            <div className="form-card-icon">
              <FaUserGraduate />
            </div>
            <h3>Student Information</h3>
          </div>
          
          <Form onSubmit={handleSubmit} className="student-form">
            <Row>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaIdCard className="label-icon" />
                    Student ID *
                  </label>
                  <input
                    type="text"
                    name="studentId"
                    value={student.studentId}
                    onChange={handleChange}
                    required
                    maxLength={20}
                    placeholder="e.g., STU001"
                    className="form-input"
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaCalendarAlt className="label-icon" />
                    Enrollment Year *
                  </label>
                  <input
                    type="number"
                    name="enrollmentYear"
                    value={student.enrollmentYear}
                    onChange={handleChange}
                    required
                    min={2000}
                    max={2030}
                    placeholder="e.g., 2024"
                    className="form-input"
                  />
                </div>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaUser className="label-icon" />
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={student.firstName}
                    onChange={handleChange}
                    required
                    maxLength={50}
                    placeholder="First Name"
                    className="form-input"
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaUser className="label-icon" />
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={student.lastName}
                    onChange={handleChange}
                    required
                    maxLength={50}
                    placeholder="Last Name"
                    className="form-input"
                  />
                </div>
              </Col>
            </Row>

            <div className="form-group">
              <label className="form-label">
                <FaEnvelope className="label-icon" />
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={student.email}
                onChange={handleChange}
                required
                placeholder="student@university.edu"
                className="form-input"
              />
            </div>

            <Row>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaPhone className="label-icon" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={student.phone}
                    onChange={handleChange}
                    maxLength={15}
                    placeholder="+1234567890"
                    className="form-input"
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaGraduationCap className="label-icon" />
                    Major
                  </label>
                  <select
                    name="major"
                    value={student.major}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select Major</option>
                    {majors.map(major => (
                      <option key={major} value={major}>{major}</option>
                    ))}
                  </select>
                </div>
              </Col>
            </Row>

            <div className="form-actions">
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <div className="loading-spinner">
                    <div className="spinner"></div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  <>
                    <FaSave className="me-2" />
                    {isEditMode ? 'Update Student' : 'Create Student'}
                  </>
                )}
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate('/students')}
              >
                Cancel
              </button>
            </div>
          </Form>
        </div>
      </div>

      {/* Footer Section */}
      <div className="form-footer">
        <div className="footer-content">
          <div className="footer-info">
            <span className="footer-text">
              {isEditMode ? 'Editing existing student' : 'Creating new student'}
            </span>
            <span className="footer-separator">•</span>
            <span className="footer-text">
              All fields marked with * are required
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;