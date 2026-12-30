
# Team Availability Tracker

A responsive web application to manage team members and their availability.

## Features

- Displays 7 sample team members.
- Green cards indicate available members.
- Grey cards indicate unavailable members.
- Toggle switches to update availability.
- Available members count updates automatically.
- SQLite database stores availability.
- Changes remain saved after refreshing.
- Responsive mobile-friendly design.
- Flask REST API with GET and PATCH routes.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

## Project Structure

team-availability-tracker/
- app.py
- requirements.txt
- README.md
- templates/
  - index.html
- static/
  - style.css
  - script.js

## Installation

1. Clone the repository.

2. Install dependencies:

   pip install -r requirements.txt

3. Run the application:

   python app.py

4. Open your browser:

   http://127.0.0.1:5000

## API Routes

- GET /members - Get all team members.
- PATCH /members/id - Update member availability.

## Database

SQLite database is automatically created when the application starts.

## Screenshots

Add desktop and mobile screenshots here.
