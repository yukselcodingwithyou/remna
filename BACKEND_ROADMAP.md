# Backend Roadmap for Remna

This document outlines a suggested roadmap for developing the backend services for the Remna application.

## 1. Technology Stack

For a rapid and scalable development process, the following technologies are recommended:

*   **Runtime Environment:** Node.js
*   **Framework:** Express.js or Fastify (Fastify is generally faster)
*   **Database:** PostgreSQL (for relational data) or MongoDB (for a more flexible, document-based approach)
*   **Authentication:** JWT (JSON Web Tokens)
*   **Deployment:** Docker, Vercel, or a similar serverless platform

## 2. Database Schema

Here is a potential database schema to get started.

### Users

*   `id` (Primary Key)
*   `nickname` (String, unique)
*   `password` (String, hashed)
*   `created_at` (Timestamp)
*   `updated_at` (Timestamp)

### Notebooks

*   `id` (Primary Key)
*   `user_id` (Foreign Key to Users)
*   `title` (String)
*   `quote` (String)
*   `color` (String)
*   `created_at` (Timestamp)
*   `updated_at` (Timestamp)

### Entries

*   `id` (Primary Key)
*   `notebook_id` (Foreign Key to Notebooks)
*   `user_id` (Foreign Key to Users)
*   `title` (String)
*   `content` (Text)
*   `visibility` (Enum: 'private', 'anonymous', 'public')
*   `created_at` (Timestamp)
*   `updated_at` (Timestamp)

### Feelings

*   `id` (Primary Key)
*   `name` (String, unique)

### Entry Feelings (Many-to-Many)

*   `entry_id` (Foreign Key to Entries)
*   `feeling_id` (Foreign Key to Feelings)

## 3. API Structure

A RESTful API is recommended. Here are some example endpoints:

*   **Authentication**
    *   `POST /api/auth/register`
    *   `POST /api/auth/login`
    *   `GET /api/auth/me`
*   **Notebooks**
    *   `GET /api/notebooks`
    *   `POST /api/notebooks`
    *   `GET /api/notebooks/:id`
    *   `PUT /api/notebooks/:id`
    *   `DELETE /api/notebooks/:id`
*   **Entries**
    *   `GET /api/entries`
    *   `POST /api/entries`
    *   `GET /api/entries/:id`
    *   `PUT /api/entries/:id`
    *   `DELETE /api/entries/:id`
*   **Feelings**
    *   `GET /api/feelings`

## 4. Development Phases

### Phase 1: Core Functionality

1.  Set up the project with Node.js and Express/Fastify.
2.  Design and implement the database schema.
3.  Implement user registration and JWT-based authentication.
4.  Develop CRUD APIs for notebooks and entries.

### Phase 2: Social Features

1.  Implement the concept of "feeling" an entry.
2.  Develop APIs for anonymous and public entries.
3.  Create a notification system for when users interact with entries.

### Phase 3: AI Features

1.  Integrate a natural language processing (NLP) library (e.g., `natural`).
2.  Develop logic to analyze entry content for emotional sentiment.
3.  Implement a recommendation engine for writing prompts based on user's emotional state.

### Phase 4: Deployment and Scaling

1.  Dockerize the application.
2.  Set up a CI/CD pipeline for automated testing and deployment.
3.  Deploy to a scalable platform like Vercel or AWS.
4.  Monitor and optimize performance.
