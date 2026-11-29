Lectra: System Architecture

1. Architectural Layer and Approach

Lectra will use a three-tier architecture 

1. Presentation layer (Frontend): The user interface used by lecturers and students. Lecturers can create attendance sessions, display QR codes, review and edit records, and view reports. Students can scan QR codes and view their attendance history.
2. Application layer (Backend/API): Handles the system's business logic. It authenticates users, manages courses and attendance sessions, validates QR check-ins, enforces attendance deadlines, prevents duplicate submissions, and prepares reports.
3. Data layer (Database): Stores user accounts, course registrations, attendance sessions, attendance records, and modification history.

The frontend communicates with the backend through REST API endpoints. The backend validates each request and reads or writes data in the database.

Main attendance flow

1. A lecturer logs in and creates an attendance session for a course.
2. The backend creates the session and a time-limited QR token.
3. The lecturer displays the QR code to students.
4. A student logs in and scans the QR code.
5. The backend checks that the student is registered for the course, the session is active, the QR token is valid, and the student has not already submitted attendance.
6. If all checks pass, the backend saves the attendance record as Present.
7. When the session expires, the backend rejects new check-ins. The lecturer can review records, make permitted changes, and view reports.

2. Backend Components

2.1 Authentication and Authorization
- Handles student and lecturer registration, login, and logout.
- Verifies user credentials.
- Restricts actions according to the user's role.
- Protects attendance records from unauthorized access.

2.2 Course and Student Management
- Maintains courses and course registrations.
- Provides the lecturer with the list of students registered for a course.
- Supports searching for students by name or matric number.

2.3 Attendance Session Management
- Allows lecturers to create, extend, or terminate attendance sessions.
- Stores the session's course, opening time, closing time, and status.
- Automatically closes sessions when their permitted time expires.

2.4 QR Code Management
- Generates a unique QR code/token for each attendance session.
- Makes the QR token invalid when the session ends or expires.
- Provides the information needed for the student's in-platform QR scanner.

2.5 Attendance Recording and Validation
- Validates each student's check-in request.
- Checks session timing, course registration, and QR validity.
- Prevents duplicate attendance submissions from the same device, as required by the PRD.
- Saves the attendance status and submission time.

2.6 Attendance Modification and Audit
- Allows lecturers to change a student's attendance status.
- Stores the updated status and the lecturer's reason for the change.
- Keeps a modification history so changes can be tracked.
- Supports notifying students when their records are changed, as described in the PRD's MVP requirements.

2.7 Attendance History and Reporting
- Shows students their attendance history organized by course.
- Provides lecturers with present/absent lists and attendance summaries.
- Supports filtering reports by course and date.

3. Proposed Technology Stack and Reasons

The PRD describes the required features but does not specify programming languages or frameworks. The following is a proposed stack for implementing Lectra.

| Part | Proposed technology | Reason |
|---|---|---|
| Frontend | React | Suitable for building separate, responsive dashboards for lecturers and students. |
| Backend | Node.js with Express | Supports REST APIs and is straightforward to organize into feature-based backend modules. |
| Database | PostgreSQL | A relational database fits connected data such as users, courses, sessions, and attendance records. It supports relationships and constraints that help maintain accurate records. |
| Authentication | JSON Web Tokens (JWT) with password hashing | Supports authenticated API access and role-based authorization. Passwords should be stored as hashes, not plain text. |
| QR codes | A QR-code generation library plus server-side token validation | Enables a unique QR code for each session; the backend remains responsible for checking whether it is valid and still active. |

Why this stack fits Lectra

- Security: Authentication and role checks protect student and lecturer records.
- Accuracy: PostgreSQL relationships and constraints help prevent inconsistent attendance data.
- Performance: A REST API can process attendance submissions promptly.
- Scalability: The backend and database can be expanded as more courses and students use the system.
- Maintainability: Separating the application into backend components makes it easier to test and update individual features.

4. Summary

Lectra is proposed as a three-tier system with a frontend presentation layer, a backend application/API layer, and a PostgreSQL data layer. Its backend is divided into authentication, course management, session management, QR-code validation, attendance recording, record modification, and reporting components. This design addresses the PRD's goals of reducing attendance-taking time, organizing records, improving retrieval, and reducing proxy attendance.

