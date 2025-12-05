# Fix MySQL Connection Issue

## Problem
The application cannot connect to MySQL because the password in `application.properties` doesn't match your MySQL root password.

## Solution

### Option 1: Update the Password in application.properties

1. Open `src/main/resources/application.properties`
2. Find this line:
   ```
   spring.datasource.password=root
   ```
3. Change `root` to your actual MySQL root password:
   ```
   spring.datasource.password=YOUR_ACTUAL_MYSQL_PASSWORD
   ```
4. Save the file
5. Run the application again:
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-24"
   .\mvnw.cmd spring-boot:run
   ```

### Option 2: Reset MySQL Root Password (if you forgot it)

If you don't know your MySQL password, you can reset it:

1. Stop MySQL service:
   ```powershell
   Stop-Service MySQL80
   ```

2. Start MySQL in safe mode (skip grant tables):
   ```powershell
   mysqld --skip-grant-tables --console
   ```

3. In another terminal, connect to MySQL:
   ```powershell
   mysql -u root
   ```

4. Reset the password:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
   FLUSH PRIVILEGES;
   EXIT;
   ```

5. Restart MySQL service normally

### Option 3: Use a Different MySQL User

You can also create a new MySQL user for this application:

```sql
CREATE USER 'studentapp'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON student_management_db.* TO 'studentapp'@'localhost';
FLUSH PRIVILEGES;
```

Then update `application.properties`:
```
spring.datasource.username=studentapp
spring.datasource.password=your_password
```

---

**After updating the password, the application should start successfully!**


