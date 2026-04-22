# Backend Setup Instructions

1. Environment Configuration

Rename the environment file and update your database credentials:

cp .env-example .env

Edit the .env file and add your MySQL configuration (host, user, password, database).

2. Database Setup

Create a MySQL database:

CREATE DATABASE expense_db;

Then create the required table:

CREATE TABLE `expenses` (
`id` INT NOT NULL AUTO_INCREMENT,
`title` VARCHAR(255) DEFAULT NULL,
`amount` DECIMAL(10,2) DEFAULT NULL,
`created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (`id`)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci; 3. Install Dependencies

Navigate to the backend directory:

cd backend

Install required packages:

npm install 4. Run the Backend Server

Start the development server:

npm run dev

Frontend Setup Instructions

1. Environment Configuration

Rename the environment file and configure the required variables:

cp .env-example .env

Update the .env file with the appropriate values (e.g., API base URL).

2. Install Dependencies

Navigate to the frontend directory:

cd frontend

Install required packages:

npm install

3. Run the Frontend Application

Start the development server:

npm start

The app will typically run on:
http://localhost:5173/
