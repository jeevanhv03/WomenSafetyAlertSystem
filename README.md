# Women's Safety Alert System

A full-stack web application to help women send SOS alerts with their live location to emergency contacts and check zone safety status.

## Features

- User registration and login
- Add/manage emergency contacts
- Map-based live location display (Google Maps)
- SOS Alert: Instantly send your location to contacts
- Zone safety indicator (safe/caution/unsafe)

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript, Google Maps API
- **Backend:** Java Spring Boot, MySQL
- **Email:** JavaMail API

## Getting Started

### Frontend

1. Go to the `frontend/` folder.
2. Open `index.html` in your browser.
3. For map and SOS features, set your Google Maps API key in `dashboard.html`.

### Backend

1. Go to the `backend/` folder.
2. Configure database in `src/main/resources/application.properties`.
3. Run the Spring Boot application.

### Database

- Use the `schema.sql` file in `backend/src/main/resources/` to create tables in MySQL.

## Project Structure

```
WomenSafetyAlertSystem/
├── backend/
│   └── ... (Spring Boot code)
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── contacts.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── map.js
│   └── assets/
│       └── logo.png
```

## Authors

- Project by Chotu (and contributors!)
