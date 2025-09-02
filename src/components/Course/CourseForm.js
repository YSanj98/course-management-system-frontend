import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { FaSave, FaArrowLeft, FaGraduationCap, FaCode, FaBook, FaClock, FaUsers, FaEdit, FaPlus } from 'react-icons/fa';
import { courseAPI } from '../../api/api';
import './CourseForm.css';

const CourseForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [course, setCourse] = useState({
    code: '',
    title: '',
    description: '',
    creditHours: '',
    maxStudents: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchCourse();
    }
  }, [id, isEditMode]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const response = await courseAPI.getById(id);
      setCourse(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch course details.');
      console.error('Error fetching course:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse(prev => ({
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
      const courseData = {
        ...course,
        creditHours: parseInt(course.creditHours),
        maxStudents: parseInt(course.maxStudents)
      };

      if (isEditMode) {
        await courseAPI.update(id, courseData);
        setSuccess(true);
        setTimeout(() => navigate('/courses'), 2000);
      } else {
        await courseAPI.create(courseData);
        setSuccess(true);
        setTimeout(() => navigate('/courses'), 2000);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 
        `Failed to ${isEditMode ? 'update' : 'create'} course. Please try again.`
      );
      console.error('Error saving course:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="course-form-container">
      {/* Header Section */}
      <div className="form-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-icon">
              {isEditMode ? <FaEdit /> : <FaPlus />}
            </div>
            <div>
              <h1 className="header-title">
                {isEditMode ? 'Edit Course' : 'Add New Course'}
              </h1>
              <p className="header-subtitle">
                {isEditMode ? 'Update course information and details' : 'Create a new course for your curriculum'}
              </p>
            </div>
          </div>
          <button 
            className="back-btn"
            onClick={() => navigate('/courses')}
          >
            <FaArrowLeft className="me-2" />
            Back to Courses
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
                Course {isEditMode ? 'updated' : 'created'} successfully! Redirecting...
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
              <FaGraduationCap />
            </div>
            <h3>Course Information</h3>
          </div>
          
          <Form onSubmit={handleSubmit} className="course-form">
            <Row>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaCode className="label-icon" />
                    Course Code *
                  </label>
                  <input
                    type="text"
                    name="code"
                    value={course.code}
                    onChange={handleChange}
                    required
                    maxLength={10}
                    placeholder="e.g., CS101"
                    className="form-input"
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className="form-group">
                  <label className="form-label">
                    <FaClock className="label-icon" />
                    Credit Hours *
                  </label>
                  <input
                    type="number"
                    name="creditHours"
                    value={course.creditHours}
                    onChange={handleChange}
                    required
                    min={1}
                    max={6}
                    placeholder="e.g., 3"
                    className="form-input"
                  />
                </div>
              </Col>
            </Row>

            <div className="form-group">
              <label className="form-label">
                <FaBook className="label-icon" />
                Course Title *
              </label>
              <input
                type="text"
                name="title"
                value={course.title}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="e.g., Introduction to Programming"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <FaBook className="label-icon" />
                Description
              </label>
              <textarea
                rows={4}
                name="description"
                value={course.description}
                onChange={handleChange}
                maxLength={500}
                placeholder="Provide a detailed description of the course content, objectives, and learning outcomes..."
                className="form-textarea"
              />
              <div className="char-count">
                {course.description.length}/500 characters
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <FaUsers className="label-icon" />
                Maximum Students *
              </label>
              <input
                type="number"
                name="maxStudents"
                value={course.maxStudents}
                onChange={handleChange}
                required
                min={1}
                max={100}
                placeholder="e.g., 30"
                className="form-input"
              />
            </div>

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
                    {isEditMode ? 'Update Course' : 'Create Course'}
                  </>
                )}
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate('/courses')}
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
              {isEditMode ? 'Editing existing course' : 'Creating new course'}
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

export default CourseForm;