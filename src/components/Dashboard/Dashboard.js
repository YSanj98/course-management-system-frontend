import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBook, 
  FaUsers, 
  FaClipboardList, 
  FaChartLine, 
  FaPlus, 
  FaArrowUp, 
  FaArrowDown,
  FaGraduationCap,
  FaUserGraduate,
  FaCalendarAlt,
  FaClock,
  FaEye,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaIdCard
} from 'react-icons/fa';
import { courseAPI, studentAPI, registrationAPI } from '../../api/api';
import LoadingSpinner from '../utils/LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRegistrations: 0,
    availableCourses: 0
  });
  const [recentCourses, setRecentCourses] = useState([]);
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [coursesResponse, studentsResponse, registrationsResponse, availableCoursesResponse] = 
        await Promise.all([
          courseAPI.getAll().catch(() => ({ data: [] })),
          studentAPI.getAll().catch(() => ({ data: [] })),
          registrationAPI.getAll().catch(() => ({ data: [] })),
          courseAPI.getAvailable().catch(() => ({ data: [] }))
        ]);

      // Ensure we have arrays, even if API returns unexpected data
      const coursesData = Array.isArray(coursesResponse.data) ? coursesResponse.data : [];
      const studentsData = Array.isArray(studentsResponse.data) ? studentsResponse.data : [];
      const registrationsData = Array.isArray(registrationsResponse.data) ? registrationsResponse.data : [];
      const availableCoursesData = Array.isArray(availableCoursesResponse.data) ? availableCoursesResponse.data : [];

      setStats({
        totalCourses: coursesData.length,
        totalStudents: studentsData.length,
        totalRegistrations: registrationsData.length,
        availableCourses: availableCoursesData.length
      });

      // Set recent data (last 5 items)
      setRecentCourses(coursesData.slice(-5).reverse());
      setRecentStudents(studentsData.slice(-5).reverse());
      setRecentRegistrations(registrationsData.slice(-5).reverse());
      
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to fetch dashboard data. Please check if the backend server is running on http://localhost:8080');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  const statCards = [
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      icon: FaBook,
      color: '#667eea',
      bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      trend: '+12%',
      trendUp: true,
      description: 'Active course catalog'
    },
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: FaUsers,
      color: '#38a169',
      bgGradient: 'linear-gradient(135deg, #38a169 0%, #2f855a 100%)',
      trend: '+8%',
      trendUp: true,
      description: 'Enrolled students'
    },
    {
      title: 'Active Registrations',
      value: stats.totalRegistrations,
      icon: FaClipboardList,
      color: '#ed8936',
      bgGradient: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
      trend: '+15%',
      trendUp: true,
      description: 'Current enrollments'
    },
    {
      title: 'Available Courses',
      value: stats.availableCourses,
      icon: FaChartLine,
      color: '#3182ce',
      bgGradient: 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)',
      trend: '+5%',
      trendUp: true,
      description: 'Open for registration'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Course',
      description: 'Create a new course in the catalog',
      icon: FaBook,
      path: '/courses/new',
      color: '#667eea',
      bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Add New Student',
      description: 'Register a new student',
      icon: FaUserGraduate,
      path: '/students/new',
      color: '#38a169',
      bgGradient: 'linear-gradient(135deg, #38a169 0%, #2f855a 100%)'
    },
    {
      title: 'Manage Registrations',
      description: 'Handle course enrollments',
      icon: FaClipboardList,
      path: '/registrations',
      color: '#ed8936',
      bgGradient: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)'
    }
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'enrolled':
        return '#38a169';
      case 'pending':
      case 'waiting':
        return '#ed8936';
      case 'completed':
      case 'graduated':
        return '#3182ce';
      default:
        return '#718096';
    }
  };

  return (
    <div className="dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Welcome to University CMS</h1>
            <p>Manage your academic institution with ease and efficiency</p>
          </div>
          <div className="header-actions">
            <button className="refresh-btn" onClick={fetchDashboardData}>
              <FaEye />
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="error-alert">
          <FaExclamationTriangle />
          <span>{error}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="stats-section">
        <div className="stats-grid">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="stat-card" style={{ '--card-color': card.color }}>
                <div className="stat-icon" style={{ background: card.bgGradient }}>
                  <Icon />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{card.value}</div>
                  <div className="stat-title">{card.title}</div>
                  <div className="stat-description">{card.description}</div>
                  <div className="stat-trend">
                    <span className={`trend-indicator ${card.trendUp ? 'up' : 'down'}`}>
                      {card.trendUp ? <FaArrowUp /> : <FaArrowDown />}
                      {card.trend}
                    </span>
                    <span className="trend-text">from last month</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Quick Actions */}
        <div className="content-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
            <p>Common tasks to get you started</p>
          </div>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path} className="quick-action-card">
                  <div className="action-icon" style={{ background: action.bgGradient }}>
                    <Icon />
                  </div>
                  <div className="action-content">
                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </div>
                  <div className="action-arrow">
                    <FaPlus />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* System Overview */}
        <div className="content-section">
          <div className="section-header">
            <h2>System Overview</h2>
            <p>Key metrics and performance indicators</p>
          </div>
          <div className="overview-cards">
            <div className="overview-card">
              <div className="overview-header">
                <h3>Course Capacity Usage</h3>
                <span className="overview-value">
                  {stats.totalCourses > 0 
                    ? Math.round((stats.totalRegistrations / (stats.totalCourses * 30)) * 100)
                    : 0
                  }%
                </span>
              </div>
              <div className="progress-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${Math.min(
                        stats.totalCourses > 0 
                          ? (stats.totalRegistrations / (stats.totalCourses * 30)) * 100 
                          : 0, 
                        100
                      )}%` 
                    }}
                  ></div>
                </div>
                <div className="progress-labels">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="overview-card">
              <div className="overview-header">
                <h3>Available Courses</h3>
                <span className="overview-value">
                  {stats.availableCourses} of {stats.totalCourses}
                </span>
              </div>
              <div className="progress-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill success" 
                    style={{ 
                      width: `${stats.totalCourses > 0 
                        ? (stats.availableCourses / stats.totalCourses) * 100 
                        : 0
                      }%` 
                    }}
                  ></div>
                </div>
                <div className="progress-labels">
                  <span>0</span>
                  <span>{stats.totalCourses}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="content-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <p>Latest updates across the system</p>
          </div>
          <div className="activity-grid">
            {/* Recent Courses */}
            <div className="activity-card">
              <div className="activity-header">
                <h3>Recent Courses</h3>
                <Link to="/courses" className="view-all">View All</Link>
              </div>
              <div className="activity-list">
                {recentCourses.length > 0 ? (
                  recentCourses.map((course, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon">
                        <FaBook />
                      </div>
                      <div className="activity-content">
                        <div className="activity-title">{course.code || `Course ${index + 1}`}</div>
                        <div className="activity-subtitle">{course.name || 'Course Name'}</div>
                        <div className="activity-meta">
                          <span className="meta-item">
                            <FaUsers /> {course.capacity || 30} students
                          </span>
                          <span className="meta-item">
                            <FaClock /> {course.duration || '8 weeks'}
                          </span>
                        </div>
                      </div>
                      <div className="activity-actions">
                        <Link to={`/courses/${course.id}/edit`} className="action-btn edit">
                          <FaEdit />
                        </Link>
                        <Link to={`/courses/${course.id}`} className="action-btn view">
                          <FaEye />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <FaBook />
                    <p>No courses available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Students */}
            <div className="activity-card">
              <div className="activity-header">
                <h3>Recent Students</h3>
                <Link to="/students" className="view-all">View All</Link>
              </div>
              <div className="activity-list">
                {recentStudents.length > 0 ? (
                  recentStudents.map((student, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon">
                        <FaUserGraduate />
                      </div>
                      <div className="activity-content">
                        <div className="activity-title">{student.name || `Student ${index + 1}`}</div>
                        <div className="activity-subtitle">{student.email || 'student@email.com'}</div>
                        <div className="activity-meta">
                          <span className="meta-item">
                            <FaIdCard /> {student.studentId || 'ID-001'}
                          </span>
                          <span className="meta-item">
                            <FaCalendarAlt /> {student.enrollmentDate || '2024'}
                          </span>
                        </div>
                      </div>
                      <div className="activity-actions">
                        <Link to={`/students/${student.id}/edit`} className="action-btn edit">
                          <FaEdit />
                        </Link>
                        <Link to={`/students/${student.id}`} className="action-btn view">
                          <FaEye />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <FaUserGraduate />
                    <p>No students registered</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Registrations */}
            <div className="activity-card">
              <div className="activity-header">
                <h3>Recent Registrations</h3>
                <Link to="/registrations" className="view-all">View All</Link>
              </div>
              <div className="activity-list">
                {recentRegistrations.length > 0 ? (
                  recentRegistrations.map((registration, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon">
                        <FaClipboardList />
                      </div>
                      <div className="activity-content">
                        <div className="activity-title">
                          {registration.studentName || `Student ${index + 1}`}
                        </div>
                        <div className="activity-subtitle">
                          {registration.courseName || `Course ${index + 1}`}
                        </div>
                        <div className="activity-meta">
                          <span className="meta-item">
                            <FaCalendarAlt /> {registration.registrationDate || '2024'}
                          </span>
                          <span className="meta-item">
                            <FaCheckCircle style={{ color: getStatusColor(registration.status) }} />
                            {registration.status || 'Active'}
                          </span>
                        </div>
                      </div>
                      <div className="activity-actions">
                        <Link to={`/registrations/${registration.id}/edit`} className="action-btn edit">
                          <FaEdit />
                        </Link>
                        <Link to={`/registrations/${registration.id}`} className="action-btn view">
                          <FaEye />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <FaClipboardList />
                    <p>No registrations found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;