Lectra: System Architecture Decisions
1. Shape-of-System Decision
Decision: Lectra will use a client-server system with a modular monolithic application.

Lectra will be developed as a web-based application that students and lecturers can access through their internet-enabled devices. The user interface will communicate with a central application server, while the server will process requests and interact with the database where user and attendance information is stored.

The application will be organized into separate modules according to its major functions. These modules will include user authentication, course management, attendance-session management, QR-code check-in, attendance records, and report generation. Although these functions will be organized separately within the application, they will operate as one application rather than as independent microservices.

Reasons for this decision:
1. Simplicity: A modular monolithic structure is easier for a small development team to build, test, deploy, and maintain than a system made up of many independent services.
2. Cost-effectiveness: It avoids the additional hosting, monitoring, and communication costs that can come with a microservices architecture.
3. Centralized records: Since Lectra needs to keep attendance information organized by students, courses, and lecture sessions, a central application and database will make it easier to manage related records.
4. Ease of access: A web-based client-server system allows lecturers to create attendance sessions and students to scan QR codes using supported devices without requiring separate systems for each user group.
5. Future expansion: The modules can be improved or expanded as new requirements arise. If the number of users or the complexity of the system grows significantly, parts of the application can be separated into services in the future.
This decision is suitable for Lectra because its first version focuses on a defined set of functions, such as user login, QR-code attendance, attendance history, record modification, and report generation. A modular monolithic system provides a practical structure for delivering these functions without introducing unnecessary complexity.
2. Database Decision and Hosting Plan
Decision: Lectra will use PostgreSQL as its relational database management system, hosted through Supabase's managed database service.

PostgreSQL is suitable for Lectra because the system will store information that is related to one another. For example, student records are connected to registered courses, lecturers, attendance sessions, and individual attendance entries. A relational database will help maintain these relationships and reduce inconsistencies in the records.

The database will be designed to store information such as:
- Users: Student and lecturer account details and their assigned roles.
- Courses: Course codes, course titles, and course information.
- Course registrations: The students registered for each course.
- Attendance sessions: The course, date, opening time, closing time, and status of each attendance session.
- Attendance records: The student, session, attendance status, and time of submission.
- Modification records: Changes made to attendance entries, including the lecturer responsible and the reason for the change.
The database should use primary keys and foreign keys to connect related records. It should also enforce suitable constraints, such as preventing the same student from submitting attendance more than once for the same session. This supports the PRD requirement for accurate attendance records and prevention of duplicate submissions.

Hosting plan:

The PostgreSQL database will be hosted on Supabase using its managed database service. This means the development team will not need to set up and maintain its own database server.

The planned hosting arrangement is:
1. The frontend web application will be deployed on a web-hosting platform such as Vercel.
2. The application server/API will be deployed on a hosting platform such as Render.
3. The PostgreSQL database will be hosted and managed through Supabase.
4. The application server will communicate securely with the database to save and retrieve attendance information.
The team will configure database access securely, enable backups where supported by the selected hosting plan, and avoid exposing database credentials in the frontend application. The team should also test database restoration and access permissions before the system is used for real attendance records.

This hosting arrangement is appropriate for the initial version of Lectra because it reduces the amount of server administration required from the team and allows the application to be accessed online. The final hosting plans and costs will need to be checked before deployment.
3. What to Buy and What to Build
For Lectra, the team should build the features that make the product useful and distinctive, while using existing services for general infrastructure that would take unnecessary time and effort to develop from scratch.
A. What to Buy or Use as Existing Services
1. Cloud hosting: Use an existing hosting provider to make the frontend and application server accessible online instead of maintaining physical servers.
2. Managed database hosting: Use Supabase's managed PostgreSQL service rather than building and maintaining a database server independently.
3. Authentication service: Use an established authentication service, such as Supabase Auth, for standard account authentication functions. Lectra will still need to configure user roles and permissions so students and lecturers can access only the functions intended for them.
4. QR-code library: Use a reliable existing QR-code library to generate QR codes instead of writing a QR-code generation system from the beginning.
These services and tools will reduce development time and allow the team to concentrate on Lectra's main attendance-management functions. The team must review the cost, usage limits, security features, and terms of each service before adopting it.
B. What to Build
1. Lecturer dashboard: Build the interface through which lecturers can view assigned courses, create attendance sessions, and manage attendance.
2. Student dashboard: Build the interface through which students can access their courses and view their attendance history.
3. Attendance-session management: Build the functionality that allows lecturers to open, extend, and close attendance sessions according to the permitted time.
4. QR-code attendance workflow: Build the process that connects a generated session QR code to the correct attendance session and verifies a student's check-in.
5. Attendance recording: Build the logic that records students as present or absent and prevents duplicate submissions for the same session.
6. Attendance history and reports: Build the functions that organize attendance records by course and date and allow lecturers to view or filter reports.
7. Attendance modification and tracking: Build the functionality that allows authorized lecturers to change attendance statuses, provide reasons, and keep a record of modifications.
8. Search and filtering: Build the tools that allow lecturers to find students using their names or matriculation numbers and locate relevant attendance records.
The team should also build the application-specific rules that control when attendance can be submitted and ensure that expired or invalid session QR codes cannot be used.
C. Summary of the Buy-versus-Build Decision
Area	Decision	Reason
Frontend and application hosting	Use an existing hosting provider	Reduces server maintenance and deployment effort
Database hosting	Use Supabase managed PostgreSQL	Provides managed relational database hosting
Standard authentication	Use an existing authentication service	Avoids developing basic authentication infrastructure from scratch
QR-code generation	Use an existing library	Saves time on a standard technical function
Lecturer and student dashboards	Build	These interfaces must match Lectra's specific users and requirements
Attendance-session management	Build	The session rules are specific to Lectra
QR-code check-in workflow	Build	It must connect QR codes to valid Lectra attendance sessions
Attendance records and reports	Build	These are central functions of the product
Attendance modification and tracking	Build	Lectra needs its own rules for authorized changes and reasons


Conclusion

The recommended approach is to use existing, reliable services for hosting, database management, standard authentication, and QR-code generation, while building the features that directly support Lectra's attendance-management process. This approach will help the team reduce unnecessary development work, control initial costs, and focus on delivering a functional and maintainable product.