package com.studentmanagement.controller;

import com.studentmanagement.dto.ApiResponse;
import com.studentmanagement.model.Student;
import com.studentmanagement.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Student Management
 * Provides CRUD operations and search functionality for students
 */
@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentService studentService;

    /**
     * Get all students
     * @return List of all students
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(ApiResponse.success("Students retrieved successfully", students));
    }

    /**
     * Get student by ID
     * @param id Student ID
     * @return Student details
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id)
                .map(student -> ResponseEntity.ok(ApiResponse.success("Student retrieved successfully", student)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ApiResponse.error("Student not found with id: " + id)));
    }

    /**
     * Create a new student
     * @param student Student object to create
     * @return Created student
     */
    @PostMapping
    public ResponseEntity<ApiResponse<Student>> createStudent(@Valid @RequestBody Student student) {
        Student savedStudent = studentService.saveStudent(student);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Student created successfully", savedStudent));
    }

    /**
     * Update an existing student
     * @param id Student ID
     * @param student Updated student details
     * @return Updated student
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> updateStudent(@PathVariable Long id, 
                                                               @Valid @RequestBody Student student) {
        Student updatedStudent = studentService.updateStudent(id, student);
        return ResponseEntity.ok(ApiResponse.success("Student updated successfully", updatedStudent));
    }

    /**
     * Delete a student
     * @param id Student ID
     * @return Success response
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.ok(ApiResponse.success("Student deleted successfully", null));
    }

    /**
     * Get students by department
     * @param department Department name
     * @return List of students in the department
     */
    @GetMapping("/department/{department}")
    public ResponseEntity<ApiResponse<List<Student>>> getStudentsByDepartment(@PathVariable String department) {
        List<Student> students = studentService.getStudentsByDepartment(department);
        return ResponseEntity.ok(ApiResponse.success(
                "Students retrieved successfully for department: " + department, students));
    }

    /**
     * Get students by year
     * @param year Academic year
     * @return List of students in the year
     */
    @GetMapping("/year/{year}")
    public ResponseEntity<ApiResponse<List<Student>>> getStudentsByYear(@PathVariable String year) {
        List<Student> students = studentService.getStudentsByYear(year);
        return ResponseEntity.ok(ApiResponse.success(
                "Students retrieved successfully for year: " + year, students));
    }

    /**
     * Get total count of students
     * @return Total student count
     */
    @GetMapping("/count")
    public ResponseEntity<ApiResponse<Long>> getTotalStudentsCount() {
        long count = studentService.getTotalStudentsCount();
        return ResponseEntity.ok(ApiResponse.success("Total students count retrieved", count));
    }

    /**
     * Check if email exists
     * @param email Email to check
     * @return Boolean indicating if email exists
     */
    @GetMapping("/check-email/{email}")
    public ResponseEntity<ApiResponse<Boolean>> checkEmailExists(@PathVariable String email) {
        boolean exists = studentService.existsByEmail(email);
        return ResponseEntity.ok(ApiResponse.success("Email check completed", exists));
    }
}

