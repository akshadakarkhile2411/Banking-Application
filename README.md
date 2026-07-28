# Banking Application

A full-stack Banking Application developed to manage basic banking operations. This project provides a simple interface for users to perform banking activities with a Spring Boot backend and frontend interface.

## Project Overview

This Banking Application is designed to handle basic banking functionalities like account creation, viewing account details, deposit, withdrawal, and managing customer information.

## Technologies Used

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* MySQL
* REST API

### Frontend

* HTML
* CSS
* JavaScript

### Tools

* Eclipse / IntelliJ IDEA
* VS Code
* MySQL
* Postman
* Git & GitHub

## Features

* Create Bank Account
* View Account Details
* Deposit Money
* Withdraw Money
* Update Account Information
* Delete Account
* REST API Integration
* Database Connectivity using MySQL

## Project Structure

```
Banking-Application
│
├── src/main/java
│   └── Spring Boot Backend
│
├── src/main/resources
│   └── application.properties
│
├── frontend
│   ├── index.html
│   ├── css
│   └── javascript
│
└── pom.xml
```

## How to Run Backend

1. Clone the repository

```
git clone <repository-url>
```

2. Open backend project in Eclipse/IDE.

3. Configure MySQL database in:

```
application.properties
```

4. Run Spring Boot application.

Backend will start on:

```
http://localhost:8080
```

## How to Run Frontend

1. Open frontend folder in VS Code.

2. Open the HTML file.

3. Run using Live Server extension.

Frontend will open in browser.

## API Testing

API endpoints can be tested using Postman.

Example:

```
GET    /accounts
POST   /accounts
PUT    /accounts/{id}
DELETE /accounts/{id}
```

## Database

MySQL database is used to store customer and account information.

## Author

Akshada Karkhile

## License

This project is created for learning and educational purposes.
