# Quick Setup Guide to Run the Project

## Option 1: Install Maven (Recommended)

### Using Chocolatey (if installed):
```powershell
choco install maven
```

### Manual Installation:
1. Download Maven from: https://maven.apache.org/download.cgi
2. Extract to `C:\Program Files\Apache\maven`
3. Add to PATH: `C:\Program Files\Apache\maven\bin`
4. Restart terminal and run: `mvn --version`

Then run:
```bash
mvn spring-boot:run
```

## Option 2: Use an IDE

### IntelliJ IDEA:
1. Open IntelliJ IDEA
2. File → Open → Select this project folder
3. Wait for Maven to sync dependencies
4. Right-click `StudentManagementSystemApplication.java` → Run

### Eclipse:
1. File → Import → Existing Maven Projects
2. Select this project folder
3. Right-click project → Run As → Spring Boot App

## Option 3: Download Maven Wrapper

I can help you set this up. Would you like me to:
- Download and configure Maven wrapper files?
- Or do you prefer to install Maven manually?

## Database Setup

Before running, make sure:
1. MySQL is installed and running
2. Update `src/main/resources/application.properties` with your MySQL credentials:
   - username: root (or your MySQL username)
   - password: root (or your MySQL password)

The database `student_management_db` will be created automatically if it doesn't exist.


