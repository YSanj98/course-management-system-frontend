import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Card,
  Alert,
  Spinner,
  InputGroup,
  Form,
  Badge,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaGraduationCap,
  FaUsers,
  FaClock,
  FaBook,
} from "react-icons/fa";
import { courseAPI } from "../../api/api";
import LoadingSpinner from "../utils/LoadingSpinner";
import ErrorMessage from "../utils/ErrorMessage";
import "./CourseList.css";

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, searchTerm]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await courseAPI.getAll();

      // Ensure we have an array, even if API returns unexpected data
      const coursesData = Array.isArray(response.data) ? response.data : [];

      setCourses(coursesData);
      console.log("Courses loaded:", coursesData);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError(
        "Failed to fetch courses. Please check if the backend server is running on http://localhost:8080"
      );

      // Set empty array as fallback
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    // Ensure courses is always an array
    const coursesArray = Array.isArray(courses) ? courses : [];

    if (!searchTerm) {
      setFilteredCourses(coursesArray);
    } else {
      const filtered = coursesArray.filter(
        (course) =>
          (course.title &&
            course.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (course.code &&
            course.code.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredCourses(filtered);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await courseAPI.delete(id);
        const updatedCourses = courses.filter((course) => course.id !== id);
        setCourses(updatedCourses);
        setError(null);
      } catch (err) {
        console.error("Error deleting course:", err);
        setError("Failed to delete course. Please try again.");
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading courses..." />;

  return (
    <div className="course-list-container">
      {/* Header Section */}
      <div className="course-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-icon">
              <FaGraduationCap />
            </div>
            <div>
              <h1 className="header-title">Course Management</h1>
              <p className="header-subtitle">
                Manage and organize your academic courses
              </p>
            </div>
          </div>
          <Link to="/courses/new" className="add-course-btn">
            <FaPlus className="me-2" />
            Add New Course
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
            placeholder="Search courses by title or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Courses Display */}
      <div className="courses-content">
        {!Array.isArray(filteredCourses) || filteredCourses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <FaBook />
            </div>
            <h3>No Courses Found</h3>
            <p>
              {searchTerm
                ? "No courses match your search criteria."
                : "Start by adding your first course."}
            </p>
            {!searchTerm && (
              <Link to="/courses/new" className="empty-state-btn">
                <FaPlus className="me-2" />
                Add Your First Course
              </Link>
            )}
          </div>
        ) : (
          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-header-card">
                  <div className="course-code">
                    <FaGraduationCap />
                    <span>{course.code || "N/A"}</span>
                  </div>
                  <div className="course-actions">
                    <Link
                      to={`/courses/edit/${course.id}`}
                      className="action-btn edit-btn"
                      title="Edit Course"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(course.id)}
                      title="Delete Course"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="course-content">
                  <h3 className="course-title">{course.title || "N/A"}</h3>
                  <p className="course-description">
                    {course.description && course.description.length > 80
                      ? `${course.description.substring(0, 80)}...`
                      : course.description || "No description available"}
                  </p>
                </div>

                <div className="course-meta">
                  <div className="meta-item">
                    <FaClock className="meta-icon" />
                    <span className="meta-label">Credits:</span>
                    <span className="meta-value">
                      {course.creditHours || 0}
                    </span>
                  </div>
                  <div className="meta-item">
                    <FaUsers className="meta-icon" />
                    <span className="meta-label">Max Students:</span>
                    <span className="meta-value">
                      {course.maxStudents || 0}
                    </span>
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
            <span className="stat-number">
              {Array.isArray(filteredCourses) ? filteredCourses.length : 0}
            </span>
            <span className="stat-label">Total Courses</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {Array.isArray(courses) ? courses.length : 0}
            </span>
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

export default CourseList;
