# StudentHub API

A comprehensive Student Management System backend built with Node.js and Express, using a local JSON file for data storage.

## Features
- **Student CRUD operations**: Create, Read, Update, Delete students.
- **Dashboard with student statistics**: Overview of total students, average attendance, and grade distribution.
- **Search, filters, and pagination**: Efficiently query student records.
- **Attendance tracking**: Monitor attendance metrics.
- **Marks and grade calculation**: Automatically calculates grades (A, B, C, D, F) based on an array of marks.
- **CSV export**: Download student data in CSV format.
- **Local JSON storage**: No database setup required.

## Installation Requirements
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (Node Package Manager)

## Setup & Execution
1. Extract `StudentHub.zip` and navigate to the project directory:
   ```bash
   cd StudentHub
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. The server will start and listen on `http://localhost:3000`.

## API Endpoints

### Students (`/api/students`)
- `GET /` - Get all students. 
  - **Query Params**: `search` (name), `course`, `page` (default 1), `limit` (default 10).
- `GET /export` - Download students list as a CSV file.
- `GET /:id` - Get a specific student by ID.
- `POST /` - Add a new student.
  - **Body Example**: `{"name": "Alice", "course": "Physics", "attendance": 85, "marks": [80, 90, 85]}`
- `PUT /:id` - Update an existing student.
- `DELETE /:id` - Delete a student.

### Dashboard (`/api/dashboard`)
- `GET /` - Get student statistics (total students, average attendance, grade distribution).

## Troubleshooting
- **Port in use**: If port 3000 is occupied, set the `PORT` environment variable. 
  - Windows: `set PORT=4000 && npm start`
  - Mac/Linux: `PORT=4000 npm start`
- **Missing or corrupted JSON data**: If the API crashes trying to read `data/students.json`, ensure the file contains valid JSON (at least an empty array `[]`).
