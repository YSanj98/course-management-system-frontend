import React, { useState, useEffect } from 'react';
import { Table, Button, Card, Alert, InputGroup, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaUserGraduate, FaIdCard, FaEnvelope, FaGraduationCap, FaCalendarAlt, FaUsers } from 'react-icons/fa';
import { studentAPI } from '../../api/api';
import LoadingSpinner from '../utils/LoadingSpinner';
import ErrorMessage from '../utils/ErrorMessage';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await studentAPI.getAll();
      
      // Ensure we have an array, even if API returns unexpected data
      const studentsData = Array.isArray(response.data) ? response.data : [];
      
      setStudents(studentsData);
      console.log('Students loaded:', studentsData);
      
    } catch (err) {
      console.error('Error fetching students:', err);
      setError('Failed to fetch students. Please check if the backend server is running on http://localhost:8080');
      
      // Set empty array as fallback
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    // Ensure students is always an array
    const studentsArray = Array.isArray(students) ? students : [];
    
    if (!searchTerm) {
      setFilteredStudents(studentsArray);
    } else {
      const filtered = studentsArray.filter(student =>
        (student.firstName && student.firstName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (student.lastName && student.lastName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (student.studentId && student.studentId.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (student.email && student.email.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredStudents(filtered);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.delete(id);
        const updatedStudents = students.filter(student => student.id !== id);
        setStudents(updatedStudents);
        setError(null);
      } catch (err) {
        console.error('Error deleting student:', err);
        setError('Failed to delete student. Please try again.');
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading students..." />;

  return (
    <div className="student-list-container">
      {/* Header Section */}
      <div className="student-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-icon">
              <FaUserGraduate />
            </div>
            <div>
              <h1 className="header-title">Student Management</h1>
              <p className="header-subtitle">Manage and organize your student records</p>
            </div>
          </div>
          <Link to="/students/new" className="add-student-btn">
            <FaPlus className="me-2" />
            Add New Student
          </Link>
        </div>
      </div>

      {error && <ErrorMessage message={error} />}

      {/* Search Section */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-icon">
            <FaSearch />
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search students by name, ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Students Display */}
      <div className="students-content">
        {!Array.isArray(filteredStudents) || filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <FaUsers />
            </div>
            <h3>No Students Found</h3>
            <p>{searchTerm ? 'No students match your search criteria.' : 'Start by adding your first student.'}</p>
            {!searchTerm && (
              <Link to="/students/new" className="empty-state-btn">
                <FaPlus className="me-2" />
                Add Your First Student
              </Link>
            )}
          </div>
        ) : (
          <div className="students-grid">
            {filteredStudents.map((student) => (
              <div key={student.id} className="student-card">
                <div className="student-header-card">
                  <div className="student-id">
                    <FaIdCard />
                    <span>{student.studentId || 'N/A'}</span>
                  </div>
                  <div className="student-actions">
                    <Link
                      to={`/students/edit/${student.id}`}
                      className="action-btn edit-btn"
                      title="Edit Student"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(student.id)}
                      title="Delete Student"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                
                <div className="student-content">
                  <h3 className="student-name">
                    {(student.firstName || '') + ' ' + (student.lastName || 'N/A')}
                  </h3>
                  <div className="student-email">
                    <FaEnvelope className="email-icon" />
                    <span>{student.email || 'No email provided'}</span>
                  </div>
                </div>
                
                <div className="student-meta">
                  <div className="meta-item">
                    <FaGraduationCap className="meta-icon" />
                    <span className="meta-label">Major:</span>
                    <span className="meta-value">{student.major || 'Undeclared'}</span>
                  </div>
                  <div className="meta-item">
                    <FaCalendarAlt className="meta-icon" />
                    <span className="meta-label">Enrollment:</span>
                    <span className="meta-value">{student.enrollmentYear || 'N/A'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="footer-stats">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">{Array.isArray(filteredStudents) ? filteredStudents.length : 0}</span>
            <span className="stat-label">Total Students</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{Array.isArray(students) ? students.length : 0}</span>
            <span className="stat-label">Available</span>
          </div>
          {searchTerm && (
            <div className="stat-item">
              <span className="stat-number">{searchTerm.length}</span>
              <span className="stat-label">Search Length</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentList;