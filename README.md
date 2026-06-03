# GitHub Profile Analyzer API

A backend service built with Node.js, Express.js, MySQL, and GitHub API that analyzes GitHub user profiles and stores useful insights in a MySQL database.

## Features

* Fetch GitHub user profile data
* Analyze repositories and generate insights
* Store analyzed profiles in MySQL
* Retrieve all analyzed profiles
* Retrieve a single analyzed profile
* Search analyzed profiles
* Pagination support
* Rate Limiting
* Input Validation using Joi
* Caching using Node Cache
* Environment Variables support

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub REST API
* Joi
* Node Cache
* Axios

---

## Project Structure

```bash
github-profile-analyzer
│
├── config
│   └── db.js
│
├── controllers
│   └── githubController.js
│
├── middleware
│   ├── rateLimiter.js
│   └── validateUsername.js
│
├── models
│   └── githubModel.js
│
├── routes
│   └── githubRoutes.js
│
├── services
│   └── githubService.js
│
├── utils
│   └── cache.js
│
├── assets
│   ├── postman1.png
│   └── postman2.png
│
├── .env
├── app.js
└── package.json
```

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>
cd github-profile-analyzer
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file in the root directory.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer

GITHUB_TOKEN=your_github_token
```

---

## Database Setup

```sql
CREATE DATABASE github_analyzer;
```

Create the `github_profiles` table using the provided SQL schema.

---

## Run Application

```bash
npm run dev
```

Server:

```bash
http://localhost:5000
```

---

## API Endpoints

### Analyze GitHub Profile

```http
GET /api/github/analyze/:username
```

Example:

```http
GET /api/github/analyze/Kasif17
```

---

### Get All Profiles

```http
GET /api/github/profiles?page=1&limit=10
```

---

### Get Single Profile

```http
GET /api/github/profiles/:username
```

Example:

```http
GET /api/github/profiles/Kasif17
```

---

### Search Profiles

```http
GET /api/github/search?username=Kasif
```

---

## Stored Insights

The application stores:

* Username
* Name
* Bio
* Followers
* Following
* Public Repositories
* Public Gists
* Total Stars
* Total Forks
* Total Watchers
* Average Stars
* Top Repository
* Account Age
* Most Used Language
* Profile URL
* Avatar URL

---

## API Screenshots

### Analyze Profile API

![Analyze Profile](./assets/postman1.png)

### Stored Profiles API

![Stored Profiles](./assets/postman2.png)

---

## Future Improvements

* Swagger Documentation
* Docker Support
* Unit Testing (Jest)
* GitHub GraphQL API
* Redis Caching
* Authentication & Authorization

---

## Author

Mohd Kasif Khan

GitHub: https://github.com/Kasif17
