const API_URL = 'http://localhost:8080/api/students';

let students = [];
let editingId = null;

// DOM Elements
const studentForm = document.getElementById('student-form');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const studentList = document.getElementById('student-list');
const searchInput = document.getElementById('search-input');
const filterDepartment = document.getElementById('filter-department');

// Event Listeners
studentForm.addEventListener('submit', handleFormSubmit);
cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', filterStudents);
filterDepartment.addEventListener('change', filterStudents);

// Load students on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if page is loaded via file:// protocol
    if (window.location.protocol === 'file:') {
        showError('Please access this page via http://localhost:8080, not as a file');
        studentList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <div class="empty-state-message">Invalid Access Method</div>
                <div style="margin-top: 10px; font-size: 0.9em; color: #666;">
                    Please open: <strong>http://localhost:8080</strong><br>
                    Do not open the HTML file directly from your computer.
                </div>
            </div>
        `;
        return;
    }
    
    // Check if API URL is correct
    if (API_URL.includes('localhost') && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        console.warn('API URL might not match current hostname');
    }
    
    loadStudents();
});

// Check backend connection
async function checkBackendConnection() {
    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            mode: 'cors'
        });
        return response.ok;
    } catch (error) {
        console.error('Backend connection check failed:', error);
        return false;
    }
}

// Load all students
async function loadStudents() {
    try {
        // Show loading state
        studentList.innerHTML = '<div class="empty-state"><div class="empty-state-icon">⏳</div><div class="empty-state-message">Loading students...</div></div>';
        
        // Check connection first
        const isConnected = await checkBackendConnection();
        if (!isConnected) {
            throw new Error('Cannot connect to backend server');
        }
        
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            mode: 'cors'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const apiResponse = await response.json();
        
        if (apiResponse.success !== false) {
            // Handle new API response format with data wrapper
            students = Array.isArray(apiResponse.data) ? apiResponse.data : (Array.isArray(apiResponse) ? apiResponse : []);
            displayStudents(students);
        } else {
            showError(apiResponse.message || 'Failed to load students');
            studentList.innerHTML = '<div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-message">Failed to load students</div></div>';
        }
    } catch (error) {
        console.error('Error loading students:', error);
        const errorMsg = error.message.includes('Failed to fetch') || error.message.includes('NetworkError') 
            ? 'Cannot connect to backend server. Please ensure the Spring Boot application is running on http://localhost:8080'
            : `Error: ${error.message}`;
        showError(errorMsg);
        studentList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <div class="empty-state-message">Cannot connect to server</div>
                <div style="margin-top: 10px; font-size: 0.9em; color: #666;">
                    Make sure:<br>
                    • Backend is running on port 8080<br>
                    • No firewall is blocking the connection<br>
                    • Try refreshing the page (Ctrl+F5)
                </div>
            </div>
        `;
    }
}

// Display students
function displayStudents(studentsToDisplay) {
    // Ensure studentsToDisplay is an array
    if (!Array.isArray(studentsToDisplay)) {
        console.error('Invalid students data:', studentsToDisplay);
        studentsToDisplay = [];
    }
    
    if (studentsToDisplay.length === 0) {
        studentList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📚</div>
                <div class="empty-state-message">No students found. Add your first student using the form!</div>
            </div>
        `;
        return;
    }

    studentList.innerHTML = studentsToDisplay.map(student => {
        // Ensure student object has all required fields
        if (!student || !student.id) {
            console.warn('Invalid student object:', student);
            return '';
        }
        return `
        <div class="student-card">
            <div class="student-info">
                <div class="student-info-item">
                    <span class="student-info-label">Name</span>
                    <span class="student-info-value">${student.firstName || ''} ${student.lastName || ''}</span>
                </div>
                <div class="student-info-item">
                    <span class="student-info-label">Email</span>
                    <span class="student-info-value">${student.email || ''}</span>
                </div>
                <div class="student-info-item">
                    <span class="student-info-label">Phone</span>
                    <span class="student-info-value">${student.phoneNumber || ''}</span>
                </div>
                <div class="student-info-item">
                    <span class="student-info-label">Department</span>
                    <span class="student-info-value">${student.department || ''}</span>
                </div>
                <div class="student-info-item">
                    <span class="student-info-label">Year</span>
                    <span class="student-info-value">${student.year || ''}</span>
                </div>
            </div>
            <div class="student-actions">
                <button class="btn btn-edit" onclick="editStudent(${student.id})">Edit</button>
                <button class="btn btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
            </div>
        </div>
    `;
    }).filter(html => html !== '').join('');
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        department: document.getElementById('department').value,
        year: document.getElementById('year').value
    };

    try {
        let response;
        if (editingId) {
            // Update existing student
            response = await fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
        } else {
            // Create new student
            response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
        }

        const apiResponse = await response.json();
        
        if (response.ok && apiResponse.success !== false) {
            resetForm();
            loadStudents();
            showSuccess(apiResponse.message || (editingId ? 'Student updated successfully!' : 'Student added successfully!'));
        } else {
            // Handle validation errors
            if (apiResponse.data && typeof apiResponse.data === 'object' && !apiResponse.data.id) {
                const errorMessages = Object.values(apiResponse.data).join(', ');
                showError(errorMessages || apiResponse.message || 'Failed to save student');
            } else {
                showError(apiResponse.message || 'Failed to save student');
            }
        }
    } catch (error) {
        console.error('Error saving student:', error);
        showError('Error connecting to server');
    }
}

// Edit student
async function editStudent(id) {
    try {
        // Try to get student from local array first
        let student = students.find(s => s.id === id);
        
        // If not found, fetch from API
        if (!student) {
            const response = await fetch(`${API_URL}/${id}`);
            if (response.ok) {
                const apiResponse = await response.json();
                student = apiResponse.data || apiResponse;
            } else {
                showError('Student not found');
                return;
            }
        }

        if (!student) {
            showError('Student not found');
            return;
        }

        editingId = id;
        document.getElementById('student-id').value = student.id;
        document.getElementById('firstName').value = student.firstName || '';
        document.getElementById('lastName').value = student.lastName || '';
        document.getElementById('email').value = student.email || '';
        document.getElementById('phoneNumber').value = student.phoneNumber || '';
        document.getElementById('department').value = student.department || '';
        document.getElementById('year').value = student.year || '';

        formTitle.textContent = 'Edit Student';
        submitBtn.textContent = 'Update Student';
        cancelBtn.style.display = 'block';

        // Scroll to form
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error loading student for edit:', error);
        showError('Error loading student details');
    }
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            const apiResponse = await response.json().catch(() => ({}));
            loadStudents();
            showSuccess(apiResponse.message || 'Student deleted successfully!');
        } else {
            const errorData = await response.json().catch(() => ({}));
            showError(errorData.message || 'Failed to delete student');
        }
    } catch (error) {
        console.error('Error deleting student:', error);
        showError('Error connecting to server');
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    editingId = null;
    document.getElementById('student-id').value = '';
    formTitle.textContent = 'Add New Student';
    submitBtn.textContent = 'Add Student';
    cancelBtn.style.display = 'none';
}

// Filter students
function filterStudents() {
    const searchTerm = searchInput.value.toLowerCase();
    const departmentFilter = filterDepartment.value;

    let filtered = students.filter(student => {
        const matchesSearch = 
            student.firstName.toLowerCase().includes(searchTerm) ||
            student.lastName.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm) ||
            student.phoneNumber.includes(searchTerm) ||
            student.department.toLowerCase().includes(searchTerm) ||
            student.year.toLowerCase().includes(searchTerm);

        const matchesDepartment = !departmentFilter || student.department === departmentFilter;

        return matchesSearch && matchesDepartment;
    });

    displayStudents(filtered);
}

// Show success message
function showSuccess(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Show error message
function showError(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-error';
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}


