# Student Management System

A full-stack Java application for managing student information, built with Spring Boot backend and a modern HTML/CSS/JavaScript frontend.

## Features

- ✅ Add new students with validation
- ✅ View all students in a beautiful card layout
- ✅ Edit student information
- ✅ Delete students
- ✅ Search students by name, email, phone, department, or year
- ✅ Filter students by department
- ✅ Responsive design for mobile and desktop
- ✅ RESTful API architecture
- ✅ MySQL database integration

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **MySQL Database**
- **Maven** (Dependency Management)

### Frontend
- **HTML5**
- **CSS3** (Modern styling with gradients and animations)
- **JavaScript** (Vanilla JS with Fetch API)

## Prerequisites

Before running the application, make sure you have:

1. **Java JDK 17** or higher installed
2. **Maven 3.6+** installed
3. **MySQL Server** installed and running
4. **IDE** (IntelliJ IDEA, Eclipse, or VS Code) - Optional

## Setup Instructions

### 1. Database Setup

1. Start your MySQL server
2. Create a database (or let the application create it automatically):
   ```sql
   CREATE DATABASE student_management_db;
   ```
3. Update database credentials in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### 2. Build and Run the Application

#### Option 1: Using Maven Command Line

```bash
# Navigate to project directory
cd "C:\Users\vaibh\OneDrive\Desktop\java new"

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

#### Option 2: Using IDE

1. Import the project into your IDE (IntelliJ IDEA, Eclipse, etc.)
2. Wait for Maven to download dependencies
3. Run `StudentManagementSystemApplication.java` as a Java Application

### 3. Access the Application

Once the application is running:

- **Frontend**: Open your browser and navigate to `http://localhost:8080`
- **API Endpoints**: Available at `http://localhost:8080/api/students`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |
| GET | `/api/students/department/{department}` | Get students by department |
| GET | `/api/students/year/{year}` | Get students by year |

## Project Structure

```
student-management-system/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── studentmanagement/
│   │   │           ├── StudentManagementSystemApplication.java
│   │   │           ├── controller/
│   │   │           │   └── StudentController.java
│   │   │           ├── model/
│   │   │           │   └── Student.java
│   │   │           ├── repository/
│   │   │           │   └── StudentRepository.java
│   │   │           └── service/
│   │   │               └── StudentService.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── styles.css
│   │           └── script.js
│   └── test/
├── pom.xml
└── README.md
```

## Student Model

The Student entity contains the following fields:

- `id` (Long) - Auto-generated primary key
- `firstName` (String) - Student's first name
- `lastName` (String) - Student's last name
- `email` (String) - Unique email address
- `phoneNumber` (String) - 10-digit phone number
- `department` (String) - Student's department
- `year` (String) - Academic year (First Year, Second Year, etc.)

## Usage

1. **Add a Student**: Fill in the form on the left side and click "Add Student"
2. **Edit a Student**: Click the "Edit" button on any student card
3. **Delete a Student**: Click the "Delete" button and confirm
4. **Search**: Use the search box to filter students by any field
5. **Filter by Department**: Use the department dropdown to filter students

## Troubleshooting

### Port 8080 already in use
Change the port in `application.properties`:
```properties
server.port=8081
```

### Database connection error
- Ensure MySQL is running
- Verify database credentials in `application.properties`
- Check if the database exists or allow auto-creation

### CORS errors
The application already includes CORS configuration. If you encounter issues, ensure the frontend is accessing the correct API URL.

## Future Enhancements

- [ ] Add pagination for large student lists
- [ ] Implement user authentication and authorization
- [ ] Add student photo upload
- [ ] Export student data to CSV/PDF
- [ ] Add more advanced filtering options
- [ ] Implement student attendance tracking
- [ ] Add grade management features

## License

This project is open source and available for educational purposes.

## Author

Created as a full-stack Java project demonstration.

---

**Happy Coding! 🚀**


