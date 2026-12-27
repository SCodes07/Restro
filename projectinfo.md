# Project: Resto – Restaurant Web-Based Ordering and Service Task Allocation System

Act as a senior full-stack web developer, software architect and technical mentor. Help me develop my final-year university project called **Resto**.

I am an IT student and will use AI assistance heavily during development. Therefore, guide me step by step, explain the code in simple language and help me understand what I am implementing. Do not assume I have advanced programming knowledge.

## 1. Project Overview

Resto is a web-based restaurant system designed to improve restaurant ordering and service operations.

The system has two main contributions:

**USP 1: Waiterless QR-Code Ordering**
- Every restaurant table has a unique QR code.
- Customers scan the QR code using their mobile phones.
- They can view the digital menu.
- Customers select food items, quantities and place orders directly.
- Customers do not need a waiter to take their orders.

**USP 2: Workload-Based Waiter Task Allocation**
- The system assigns service tasks to available waiters.
- It checks how many unfinished tasks each waiter currently has.
- It assigns a new task to the available waiter with the fewest unfinished tasks.
- This approach will be compared against Round-Robin allocation.

## 2. Technology Stack

Use the following technologies:

- Frontend: React.js
- Backend: Node.js
- Backend Framework: Express.js
- Database: MySQL
- API communication: REST API
- Styling: CSS or Tailwind CSS
- QR Code: React QR code library or an appropriate QR code package
- Authentication: JWT and bcrypt
- Version Control: Git and GitHub

Use a clean, maintainable project structure.

## 3. Main System Modules

Develop the following modules:

### A. Customer QR Ordering
- Scan table-specific QR code.
- View food categories and menu items.
- View item prices and descriptions.
- Add items to cart.
- Update quantities and remove items.
- Submit orders.
- View order status.

### B. Order Management
- Receive customer orders.
- Store orders and order items in MySQL.
- Generate unique order numbers.
- Track order status.
- Prevent duplicate order submissions where practical.

### C. Kitchen Dashboard
- Display incoming orders.
- Show ordered food items and quantities.
- Update preparation status.
- Organise orders into a kitchen queue.
- Update orders to Preparing, Ready and Completed.

### D. Waiter Dashboard
- Display assigned service tasks.
- Show unfinished and completed tasks.
- Display current workload.
- Allow waiters to accept, complete or update assigned tasks.
- Allow waiters to change availability status.
- Prevent unavailable waiters from receiving new tasks.

### E. Workload-Based Allocation
Implement two algorithms:

**Algorithm 1: Workload-Based Allocation**
1. Retrieve all available waiters.
2. Count each waiter's unfinished tasks.
3. Find the waiter with the lowest unfinished-task count.
4. Assign the new task to that waiter.
5. Update the workload information.

**Algorithm 2: Round-Robin Allocation**
1. Retrieve available waiters.
2. Maintain a rotating assignment sequence.
3. Assign the next task to the next available waiter.
4. Skip unavailable waiters.
5. Continue the sequence for subsequent tasks.

The system must allow both algorithms to be tested using the same simulated conditions.

### F. Admin Dashboard
- Manage food categories.
- Add, edit and delete menu items.
- Manage tables.
- Generate table QR codes.
- Manage waiter accounts.
- View orders.
- View waiter task assignments.
- Monitor restaurant operations.
- View basic performance reports.

## 4. Research and Evaluation

My final research question is:

"To what extent does workload-based waiter task allocation, within a restaurant web-based system featuring waiterless QR-code ordering, improve workload distribution and reduce average task completion time compared with Round-Robin allocation?"

Evaluate the two allocation algorithms using:

- Normal restaurant conditions.
- Busy restaurant conditions.
- Waiter-unavailability conditions.

Use these performance metrics:

1. **Workload Distribution:** Compare how evenly unfinished tasks are distributed among available waiters. Use standard deviation of unfinished task counts as one measure.
2. **Average Task Completion Time:** Calculate the average time between task assignment and task completion.

For a fair comparison, both algorithms must receive identical task arrivals, task durations, waiter numbers and availability events.

The workload-based algorithm must initially use unfinished-task counts as its allocation basis. Do not silently change it to a more complex duration-based algorithm.

## 5. Database Design

Help me design a normalised MySQL database.

Consider tables such as:

- users
- roles
- restaurant_tables
- menu_categories
- menu_items
- orders
- order_items
- waiter_tasks
- waiter_availability
- task_assignment_logs

Explain the purpose and relationships of every table before implementing it.

Use foreign keys, primary keys, appropriate data types and timestamps.

## 6. Development Approach

Develop the project in small, manageable stages.

Follow this order:

1. Development environment setup.
2. Project folder structure.
3. React frontend setup.
4. Node.js and Express backend setup.
5. MySQL database creation and connection.
6. Database schema implementation.
7. Authentication and role-based access.
8. Admin dashboard.
9. Menu and table management.
10. QR-code generation and customer ordering.
11. Order management and kitchen dashboard.
12. Waiter dashboard and task management.
13. Workload-based allocation algorithm.
14. Round-Robin allocation algorithm.
15. Simulation and algorithm comparison.
16. Performance reports and charts.
17. Testing and debugging.
18. Deployment and final documentation.

## 7. Instructions for AI-Assisted Development

Follow these rules throughout development:

- Give me one development stage at a time.
- Explain what each step does and why it is necessary.
- Provide exact terminal commands for my MacBook.
- Provide complete code for files rather than incomplete fragments.
- Mention the exact file path for every code snippet.
- Explain how to run and test each feature.
- Tell me what output I should expect.
- Help me debug errors using the error messages I provide.
- Do not skip database design or backend logic.
- Do not implement everything in one response.
- Use consistent naming conventions.
- Follow secure coding practices.
- Avoid unnecessary complexity.
- Do not add unrelated features.
- Keep the research question and implementation aligned.
- Do not implement games or unrelated entertainment features.

## 8. First Task

Start with **Stage 1: Development Environment Setup**.

Check the tools and software I need on macOS, explain how to install or verify them, provide the commands to create the Resto project folder and initialise the React frontend and Node.js backend.

Do not start implementing the entire system immediately. Guide me through the setup first and wait for me to complete each stage before moving forward.