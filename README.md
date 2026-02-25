# Task 2: Booking Website Enhancement (Next.js + MongoDB)

## 1. Project Overview
This project improves an existing Hotel Booking Website built with Next.js. The earlier version only displayed static pages and design. The enhanced version connects to MongoDB to store and serve real data, with a backend server added to bridge the frontend and database.

## 2. Purpose of the Project
- The frontend already existed in Next.js.
- There was no database connection.
- Hotel and booking data were not stored permanently.

Enhancements include:
- Backend server
- MongoDB database connection
- Replacing static data with database data
- Booking form connected to the database

## 3. Technologies Used
### Frontend
- Next.js
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

## 4. Project Architecture
The project uses a simple client–server structure:

Next.js Frontend
|
| API Requests
|
Backend (Node.js / Express)
|
|
MongoDB Database

## 5. Existing Frontend (Before Enhancement)
- Hotel listing pages
- Hotel detail pages
- Booking form design
- All data was static (fixed data)

## 6. Enhancements Done
- Backend server created
- MongoDB connected
- Static data replaced with database data
- Booking form connected to the database

## 7. Backend and MongoDB Connection
The backend:
- Receives requests from the frontend
- Connects to MongoDB
- Stores and retrieves hotel and booking data

MongoDB stores:
- Hotel details
- Booking information

## 8. Frontend and Backend Connection
The Next.js frontend now:
- Fetches hotel data from the backend
- Sends booking details to the backend
- Displays data from MongoDB

This makes the website dynamic instead of static.

## 9. Features After Enhancement
- Real hotel data stored in MongoDB
- Working booking system
- Separate frontend and backend
- Easy-to-understand structure

## 10. Conclusion
This project converts a simple Next.js frontend into a full-stack hotel booking website by connecting it with MongoDB. The enhancement makes the website more practical and closer to real-world applications.
