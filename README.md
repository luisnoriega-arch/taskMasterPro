TaskMaster Pro – SaaS Microservice MVP
===================================
TaskMaster Pro is a backend microservice MVP for a corporate task management system.
This project demonstrates professional backend architecture, business logic, and data modeling.


Project Goal
===================================
“You are a freelance developer. You need to launch an MVP for a corporate task management tool.”

The goal is to demonstrate:

- Clean Architecture principles
- Strong separation of concerns
- RESTful API design
- SQLite database modeling with ORM
- CRUD operations with validation and error handling


Tech Stack
===================================
- Node.js
- Express.js
- SQLite
- ORM (Sequelize)
- Testing: Jest


Project Structure
===================================
taskmaster-pro/
src/
-app.js
--server.js
--config/
--database.js
--models/
---task.model.js
--services/
---task.service.js
--routes/
---task.routes.js
--middlewares/
---error.middleware.js
--tests/
--task.test.js
-database.sqlite
-.cursorrules
--package.json
-README.md

Installation & Setup
c
npm install
npm run dev

API runs at:
http://localhost:3000


API Endpoints
===================================

POST `/tasks`
GET `/tasks`
GET `/tasks?status=pending`  
GET `/tasks?status=completed`
GET `/tasks/:id`
PUT `/tasks/:id`
DELETE `/tasks/:id`
npm test


Cursor AI Usage
===================================
Cursor AI was used conceptually to:
- Define architecture rules
- Design the data model
- Assist in CRUD logic generation

Due to usage limitations, the rules and structure were manually implemented following Cursor AI recommendations.


Deliverables
===================================
- Source code
- README.md
- .cursorrules
- Functional backend service
- video "https://youtu.be/MxhqBGzfb6w"

Author: Luis Noriega
