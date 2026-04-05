# Full Stack Web Development - Assignment 1

## Overview
This is a full-stack student placement portal developed to fulfill the requirements of MC 4201 Assignment 1.

## How It Solves the Rubric

### Question 1: Frontend Interface
- **HTML/CSS/JS**: A fully responsive, modern dark-mode application is located in the `public/` folder.
- **CSS Selectors**: `styles.css` uses `:nth-child` pseudo-class selectors to style even and odd table rows.
- **Dynamic JS**: `script.js` hooks into the DOM to take input and inject new rows into the table cleanly.
- **AJAX JSON Fetch**: A dedicated "Load Remote Data" button triggers an asynchronous `fetch()` command parsing the `data.json` file on the server without reloading the page.

### Question 2: Node.js & Express
- **Express Server**: `server.js` boots an Express app to serve the REST API and static frontend assets.
- **NPM Packages**: Uses `express`, `mongoose`, and `body-parser`.
- **Async/Await**: The `/api/students` GET and POST routes utilize async/await to simulate and handle modern asynchronous javascript queries.

### Question 3: MongoDB Integration
- **Database**: The app connects natively to a local MongoDB instance.
- **Mongoose Schema**: Defines a strongly typed model for `Student` interactions, permanently saving student additions to the database.

## How to Run

1. **Install Dependencies**
   ```bash
   npm install
   ```
2. **Start MongoDB**
   Ensure an instance of MongoDB is running locally on port `27017` (default).
3. **Start the Server**
   ```bash
   node server.js
   ```
4. **View Interface**
   Open your browser and navigate to `http://localhost:3000`
