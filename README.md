# TO DO APP

A task management application designed with a minimalist and functional approach. This project integrates a React frontend with a Node.js and SQLite database backend.

## Key Features

Split-Panel Layout: An intuitive user interface featuring divided sections for data entry and task visualization.

Full-Stack Architecture: Seamless communication between the client and the server via a RESTful API.

Data Persistence: Utilizes SQLite to ensure your tasks remain saved even after restarting the server.

Responsive Design: Optimized for various screen sizes using Bootstrap.

## Installation and Setup

Follow these steps to set up and run the project on your local machine:

1. **Prerequisites**
   Ensure you have the following installed:

Node.js (Version 16 or higher)

NPM (included with Node.js)

2. **Clone the Repository**
   Bash

git clone <>
cd to-do-app

3. **Backend Configuration**
   Open a terminal and navigate to the server directory:

Bash

# Install server dependencies

npm install express cors sqlite3

# Start the server

node server.js
The server will be running at: http://localhost:5000

4. **Frontend Configuration**
   Open a new terminal (keep the server terminal running) and navigate to the project's root directory:

Bash

# Install client dependencies

npm install

# Install design and icon libraries

npm install bootstrap react-bootstrap

# Launch the application

npm run dev
The application will be available at: http://localhost:5173

# Usage Instructions

Add a Task: In the left panel ("PLAN YOUR DAY"), type your goal in the text field and click the "Let's do it!" button.

Mark as Completed: Click on the text of any task in the right panel to toggle the completion status (strikethrough effect).

Delete a Task: Click the trash bin icon to permanently remove a task from the list and the database.

# Tech Stack

Frontend: React.js, Vite, Bootstrap, CSS3.

Backend: Node.js, Express.

Database: SQLite3.

Icons: Custom SVG Assets
